/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "truthordare",
  aliases: ["tod", "truth-or-dare"],
  cooldown: "5",
  category: "fun",
  usage: "<@user>",
  description: "Plays Truth or Dare with a user.",
  args: true,
  execute: async (client, message) => {
    const user = message.mentions.users.first();
    if (!user) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("Red")
            .setDescription("❌ You need to mention someone to play with!"),
        ],
      });
    }

    const truths = [
      "What is your biggest fear?",
      "What is something you’ve never told anyone?",
      "If you could switch lives with someone for a day, who would it be?",
      "What is the most embarrassing thing you've ever done?",
      "If you could ask anyone a question and they had to tell the truth, who would it be and what would you ask?"
    ];

    const dares = [
      "Send a message to the person on your left (or right) saying 'I like you'.",
      "Post a silly selfie in the chat.",
      "Do 10 push-ups and take a video of it.",
      "Imitate an animal of your choice for 30 seconds.",
      "Change your nickname to something funny for the next 10 minutes."
    ];

    const isTruth = Math.random() < 0.5; // Randomly decide whether it's truth or dare

    const challenge = isTruth
      ? truths[Math.floor(Math.random() * truths.length)]
      : dares[Math.floor(Math.random() * dares.length)];

    const challengeType = isTruth ? "Truth" : "Dare";

    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("Purple")
          .setTitle(`${message.author.username} vs. ${user.username} - Truth or Dare!`)
          .setDescription(`${user.username}, it's your turn! Here's your **${challengeType}**:`)
          .addFields({ name: "Challenge", value: challenge })
          .setFooter({
            text: `Requested by ${message.author.tag}`,
            iconURL: message.author.displayAvatarURL({ dynamic: true }),
          })
          .setTimestamp(),
      ],
    });
  },
};