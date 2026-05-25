/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "joke",
  aliases: ["telljoke", "joke"],
  cooldown: "3",
  category: "fun",
  usage: "",
  description: "Tells a random joke.",
  args: false,
  execute: async (client, message) => {
    const jokes = [
      "Why don’t skeletons fight each other? They don’t have the guts.",
      "What do you call fake spaghetti? An impasta!",
      "Why don’t eggs tell jokes? They’d crack each other up.",
      "I told my wife she was drawing her eyebrows too high. She looked surprised.",
      "Why was the math book sad? It had too many problems.",
    ];

    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];

    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("Yellow")
          .setTitle("Here's a joke for you!")
          .setDescription(randomJoke)
          .setFooter({
            text: `Requested by ${message.author.tag}`,
            iconURL: message.author.displayAvatarURL({ dynamic: true }),
          })
          .setTimestamp(),
      ],
    });
  },
};