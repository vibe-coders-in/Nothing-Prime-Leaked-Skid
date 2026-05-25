/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "roll",
  aliases: ["roll-dice"],
  cooldown: "3",
  category: "fun",
  usage: "",
  description: "Rolls a dice and returns a random result from 1 to 6.",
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
  execute: async (client, message) => {
    const rollResult = Math.floor(Math.random() * 6) + 1; // Generates a random number between 1 and 6

    const rollEmbed = new EmbedBuilder()
      .setColor("Blue")
      .setTitle("🎲 Dice Roll Result")
      .setDescription(`You rolled a **${rollResult}**!`)
      .setFooter({
        text: `Requested by ${message.author.tag}`,
        iconURL: message.author.displayAvatarURL({ dynamic: true }),
      })
      .setTimestamp();

    await message.reply({ embeds: [rollEmbed] });
  },
};