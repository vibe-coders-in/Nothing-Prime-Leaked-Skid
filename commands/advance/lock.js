/** @format
 *
 * Lock Command
 * Version: 2.0
 * © 2025 TRIXO
 */

const { ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require("discord.js");

module.exports = {
  name: "lock",
  aliases: ["channellock"],
  cooldown: 5,
  category: "advance",
  usage: "[#channel]",
  description: "Locks a channel for @everyone, all roles, or a custom role.",
  args: false,
  botPerms: ["ManageChannels"],
  userPerms: ["ManageChannels"],
  execute: async (client, message, args) => {
    try {
      const channel = message.mentions.channels.first() || message.channel;

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("lock_everyone")
          .setLabel("Lock @everyone")
          .setStyle(ButtonStyle.Link), // Transparent button

        new ButtonBuilder()
          .setCustomId("lock_all_roles")
          .setLabel("Lock All Roles")
          .setStyle(ButtonStyle.Link), // Transparent button

        new ButtonBuilder()
          .setCustomId("lock_custom_role")
          .setLabel("Lock Custom Role")
          .setStyle(ButtonStyle.Link) // Transparent button
      );

      await message.reply({
        embeds: [
          new client.embed()
            .setTitle("Channel Locking")
            .setDescription("Choose who to lock this channel for:")
            .setColor("00FFFF"),
        ],
        components: [row],
      });

      const filter = (interaction) => interaction.user.id === message.author.id;
      const collector = message.channel.createMessageComponentCollector({ filter, time: 30000 });

      collector.on("collect", async (interaction) => {
        if (!interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
          return interaction.reply({
            content: "You don't have permission to lock channels!",
            ephemeral: true,
          });
        }

        if (interaction.customId === "lock_everyone") {
          await channel.permissionOverwrites.edit(message.guild.roles.everyone, {
            SendMessages: false,
          });
          await interaction.update({
            content: "🔒 Locked this channel for **@everyone**!",
            components: [],
          });
        } else if (interaction.customId === "lock_all_roles") {
          message.guild.roles.cache.forEach(async (role) => {
            if (!role.managed) {
              await channel.permissionOverwrites.edit(role, {
                SendMessages: false,
              });
            }
          });
          await interaction.update({
            content: "🔒 Locked this channel for **all roles**!",
            components: [],
          });
        } else if (interaction.customId === "lock_custom_role") {
          await interaction.reply({
            content: "Mention the role you want to lock:",
            ephemeral: true,
          });

          const roleCollector = message.channel.createMessageCollector({
            filter: (msg) => msg.author.id === message.author.id,
            time: 15000,
            max: 1,
          });

          roleCollector.on("collect", async (msg) => {
            const role = msg.mentions.roles.first() || message.guild.roles.cache.get(msg.content);
            if (!role) return msg.reply("Invalid role!");

            await channel.permissionOverwrites.edit(role, {
              SendMessages: false,
            });

            await msg.reply(`🔒 Locked this channel for **${role.name}**!`);
          });
        }
      });
    } catch (error) {
      console.error("Error executing the lock command:", error);
      await message.reply({
        embeds: [
          new client.embed()
            .setDescription("❌ **An error occurred while executing this command.**")
            .setColor("00FFFF"),
        ],
      });
    }
  },
};