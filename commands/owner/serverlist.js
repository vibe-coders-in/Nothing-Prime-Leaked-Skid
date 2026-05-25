/** @format
 *
 * Trixo By Surya
 * Version: 2.0
 * © 2024 Indians
 */

const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = {
  name: "serverlist",
  aliases: ["servers", "sl"],
  cooldown: "5",
  category: "owner",
  usage: "",
  description: "Displays a list of servers the bot is in.",
  args: false,
  vote: false,
  new: false,
  admin: true,
  owner: true, // Only bot owners can use this
  botPerms: [],
  userPerms: [],
  player: false,
  queue: false,
  inVoiceChannel: false,
  sameVoiceChannel: false,
  execute: async (client, message, args, emoji) => {
    const owners = ["965487712192843816","1206156811124604958"]; // Replace with your Discord ID

    if (!owners.includes(message.author.id)) {
      return message.reply({
        embeds: [
          new client.embed()
            .desc(`<a:Cross:1332825347791786026> | **You don't have permission to use this command!**`)
            .setColor("00FFFF"),
        ],
      });
    }

    // Pagination setup
    const servers = client.guilds.cache.map((guild) => `**${guild.name}** ID: ${guild.id} - ${guild.memberCount} members`);
    const chunkSize = 10;
    let currentPage = 0;

    const getPage = (page) => {
      const start = page * chunkSize;
      const end = start + chunkSize;
      return servers.slice(start, end).join("\n") || "<a:Cross:1332825347791786026> | No servers found.";
    };

    const embed = new client.embed()
      .setTitle("<:DNAbunBeauty:1318973196275290166> Server List")
      .setDescription(getPage(currentPage))
      .setFooter({ text: `<:DNAbunBeauty:1318973196275290166> | Total Servers: ${client.guilds.cache.size}` });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId("prev").setLabel("BACK").setStyle(ButtonStyle.Primary).setDisabled(currentPage === 0),
      new ButtonBuilder().setCustomId("next").setLabel("NEXT").setStyle(ButtonStyle.Primary).setDisabled(currentPage === Math.ceil(servers.length / chunkSize) - 1)
    );

    const messageReply = await message.reply({ embeds: [embed], components: [row] });

    const filter = (interaction) => interaction.user.id === message.author.id;
    const collector = messageReply.createMessageComponentCollector({ filter, time: 60000 });

    collector.on("collect", async (interaction) => {
      if (interaction.customId === "prev") {
        currentPage--;
      } else if (interaction.customId === "next") {
        currentPage++;
      }

      await interaction.update({
        embeds: [embed.setDescription(getPage(currentPage))],
        components: [
          new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId("prev").setLabel("◀️ Back").setStyle(ButtonStyle.Primary).setDisabled(currentPage === 0),
            new ButtonBuilder().setCustomId("next").setLabel("Next ▶️").setStyle(ButtonStyle.Primary).setDisabled(currentPage === Math.ceil(servers.length / chunkSize) - 1)
          ),
        ],
      });
    });

    collector.on("end", () => {
      messageReply.edit({ components: [] }).catch(() => {});
    });
  },
};