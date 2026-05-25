/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "dare",
  aliases: ["darechallenge", "askdare"],
  cooldown: "5",
  category: "fun",
  usage: "",
  description: "Gives a random dare challenge.",
  args: false,
  execute: async (client, message) => {
    const dares = [
      "Send a message to the person on your left (or right) saying 'I like you'.",
      "Post a silly selfie in the chat.",
      "Do 10 push-ups and take a video of it.",
      "Imitate an animal of your choice for 30 seconds.",
      "Change your nickname to something funny for the next 10 minutes.",
      "Do a cartwheel in the room and record it.",
      "Pretend to be a waiter/waitress and take someone’s order for a minute.",
      "Dance to a song of your choice for 30 seconds.",
      "Talk in an accent (e.g., British, French, etc.) for the next 5 minutes.",
      "Call someone and sing them 'Happy Birthday' even if it's not their birthday."
    ];

    const randomDare = dares[Math.floor(Math.random() * dares.length)];

    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("Green")
          .setTitle("Dare Time!")
          .setDescription(`Here's a dare for you: **${randomDare}**`)
          .setFooter({
            text: `Requested by ${message.author.tag}`,
            iconURL: message.author.displayAvatarURL({ dynamic: true }),
          })
          .setTimestamp(),
      ],
    });
  },
};