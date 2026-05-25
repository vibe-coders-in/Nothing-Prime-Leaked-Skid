/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = {
  name: "support",
  aliases: ["sup"],
  cooldown: 5, // 5-second cooldown
  category: "information",
  usage: "",
  description: "Provides links to the support server and developer link.",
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
      // Ensure support and developer links are properly set
      const supportServerLink = client.support || ""; // Default support link if not set
      const developerlink = client.devs || "https://discord.com/users/965487712192843816"; // Default dev link if not set

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setLabel("Join Support Server")
          .setStyle(ButtonStyle.Link)
          .setURL(supportServerLink),
        new ButtonBuilder()
          .setLabel("Talk With Developer")
          .setStyle(ButtonStyle.Link)
          .setURL(developerlink)
      );

      await message.reply({
        embeds: [
          new client.embed()
            .setTitle(`${emoji.support} Need Assistance?`)
            .setDescription(
              `If you need help, feel free to join our [Support Server](${supportServerLink}) or check out our [developer](${developerlink}).`
            )
            .setFooter({
              text: "Made By Trixo's Team| Trixo Is Love",
              iconURL: client.user.displayAvatarURL(),
            })
            .setTimestamp(),
        ],
        components: [row],
      });
    } catch (error) {
      console.error("Error executing the support command:", error);
      await message.reply({
        embeds: [
          new client.embed()
            .setDescription(
              `${emoji.no} **An error occurred while executing this command. Please try again later or contact support.**`
            )
            .setColor("Red"),
        ],
      });
    }
  },
};