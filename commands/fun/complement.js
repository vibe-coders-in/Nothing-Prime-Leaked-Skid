/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "compliment",
  aliases: ["complimentme", "givecompliment"],
  cooldown: "3",
  category: "fun",
  usage: "",
  description: "Gives a random compliment.",
  args: false,
  execute: async (client, message) => {
    const compliments = [
      "You're an amazing friend!",
      "You're a gift to those around you.",
      "You're a smart cookie!",
      "You light up the room.",
      "You're one of a kind!",
      "You make the world a better place!",
    ];

    const randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];

    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("Pink")
          .setTitle("Here's a compliment!")
          .setDescription(randomCompliment)
          .setFooter({
            text: `Requested by ${message.author.tag}`,
            iconURL: message.author.displayAvatarURL({ dynamic: true }),
          })
          .setTimestamp(),
      ],
    });
  },
};