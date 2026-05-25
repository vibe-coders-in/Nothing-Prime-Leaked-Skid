/** @format
 *
 * Trixo By Surya
 * Version: 2.0
 * © 2024 Indians
 */

const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = {
  name: "vote",
  aliases: [],
  cooldown: 2, // 2-second cooldown
  category: "information",
  usage: "",
  description: "Provides the link to vote for Trixo.",
  args: false,
  vote: false,
  new: false,
  admin: false,
  owner: false,
  botPerms: [],
  userPerms: [],
  player: false,
  queue: false,
  inVoiceChannel: false,
  sameVoiceChannel: false,
  execute: async (client, message, args, emoji) => {
    try {
      // Ensure vote link is properly set
      const voteLink = client.vote || "https://top.gg/bot/1297652668520595536/vote"; // Default vote link if not set

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setLabel("Vote Trixo")
          .setStyle(ButtonStyle.Link)
          .setEmoji("<:topgg:1328422724175134731>") // Add your desired emoji here
          .setURL(voteLink)
      );

      await message.reply({
        embeds: [
          new client.embed()
            .setTitle(`**Vote for Trixo**`)
            .setDescription(
              `Support the development of Trixo by voting for it on Top.gg!\n\n[Vote Me](${voteLink}).`
            )
            .setFooter({
              text: "Made By Surya | Trixo Is Love",
              iconURL: client.user.displayAvatarURL(),
            })
            .setTimestamp(),
        ],
        components: [row],
      });
    } catch (error) {
      console.error("Error executing the vote command:", error);
      await message.reply({
        embeds: [
          new client.embed()
            .setDescription(
              `<a:Cross:1332825347791786026> **An error occurred while executing this command. Please try again later or contact support.**`
            )
            .setColor("00FFFF"),
        ],
      });
    }
  },
};