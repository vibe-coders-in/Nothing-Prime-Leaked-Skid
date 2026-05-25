/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "truth",
  aliases: ["truthquestion", "asktruth"],
  cooldown: "5",
  category: "fun",
  usage: "",
  description: "Asks a random truth question.",
  args: false,
  execute: async (client, message) => {
    const truths = [
      "What is your biggest fear?",
      "What is something you've never told anyone?",
      "If you could change one thing about your life, what would it be?",
      "What is the most embarrassing thing you've ever done?",
      "Have you ever lied to get out of trouble? What was the lie?",
      "What is your most unusual talent?",
      "If you could switch lives with someone for a day, who would it be?",
      "What is something you regret doing?",
      "If you could live anywhere in the world, where would it be?",
      "What is the most awkward situation you've ever been in?"
    ];

    const randomTruth = truths[Math.floor(Math.random() * truths.length)];

    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("Blue")
          .setTitle("Truth Time!")
          .setDescription(`Here's a truth question for you: **${randomTruth}**`)
          .setFooter({
            text: `Requested by ${message.author.tag}`,
            iconURL: message.author.displayAvatarURL({ dynamic: true }),
          })
          .setTimestamp(),
      ],
    });
  },
};