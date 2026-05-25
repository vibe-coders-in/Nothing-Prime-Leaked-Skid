/** @format
 *
 * Trixo By Surya
 * Version: 2.0
 * © 2024 Indians
 */

const {
  ActionRowBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

module.exports = {
  name: "voicecontrol",
  aliases: ["vc"],
  cooldown: "5",
  category: "voice",
  description: "Control voice actions in a server",
  args: false,
  admin: false,
  vote: false,
  botPerms: ["MuteMembers", "DeafenMembers", "MoveMembers"],
  userPerms: ["MuteMembers", "DeafenMembers", "MoveMembers"],
  execute: async (client, message) => {
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("mute_all")
        .setLabel("Mute All")
        .setStyle(ButtonStyle.Secondary),
      new ButtonBuilder()
        .setCustomId("unmute_all")
        .setLabel("Unmute All")
        .setStyle(ButtonStyle.Secondary),
      new ButtonBuilder()
        .setCustomId("deafen_all")
        .setLabel("Deafen All")
        .setStyle(ButtonStyle.Secondary),
      new ButtonBuilder()
        .setCustomId("undeafen_all")
        .setLabel("Undeafen All")
        .setStyle(ButtonStyle.Secondary),
      new ButtonBuilder()
        .setCustomId("kick_all")
        .setLabel("Kick All")
        .setStyle(ButtonStyle.Secondary)
    );

    let m = await message.reply({
      embeds: [
        new client.embed().desc("<:VoiceChannel:1307000031160832082> **Voice Control Options**"),
      ],
      components: [row],
    });

    const filter = (interaction) =>
      interaction.user.id === message.author.id;

    const collector = m.createMessageComponentCollector({
      filter,
      time: 60000,
    });

    collector.on("collect", async (interaction) => {
      const voiceChannel = message.member.voice.channel;

      if (!voiceChannel) {
        return interaction.reply({
          content: "❌ **You must be in a voice channel to use this command.**",
          ephemeral: true,
        });
      }

      switch (interaction.customId) {
        case "mute_all":
          voiceChannel.members.forEach((member) => {
            member.voice.setMute(true).catch(() => {});
          });
          await interaction.reply("<a:tickkk:1332825342012035213> **Muted all users in the voice channel.**");
          break;
        case "unmute_all":
          voiceChannel.members.forEach((member) => {
            member.voice.setMute(false).catch(() => {});
          });
          await interaction.reply("<a:tickkk:1332825342012035213> **Unmuted all users in the voice channel.**");
          break;
        case "deafen_all":
          voiceChannel.members.forEach((member) => {
            member.voice.setDeaf(true).catch(() => {});
          });
          await interaction.reply("<a:tickkk:1332825342012035213> **Deafened all users in the voice channel.**");
          break;
        case "undeafen_all":
          voiceChannel.members.forEach((member) => {
            member.voice.setDeaf(false).catch(() => {});
          });
          await interaction.reply("<a:tickkk:1332825342012035213> **Undeafened all users in the voice channel.**");
          break;
        case "kick_all":
          voiceChannel.members.forEach((member) => {
            member.voice.disconnect().catch(() => {});
          });
          await interaction.reply("<a:tickkk:1332825342012035213> **Kicked all users from the voice channel.**");
          break;
        default:
          break;
      }
    });

    collector.on("end", async () => {
      await m.edit({
        components: [],
      }).catch(() => {});
    });
  },
};