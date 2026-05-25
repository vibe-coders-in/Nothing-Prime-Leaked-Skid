/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "meme",
  aliases: ["memes", "funny"],
  cooldown: "3",
  category: "fun",
  usage: "",
  description: "Sends a random meme.",
  args: false,
  execute: async (client, message) => {
    const memes = [
      "https://i.imgflip.com/1bij.jpg",
      "https://i.imgflip.com/30b1gx.jpg",
      "https://i.imgflip.com/4t0m5.jpg",
      "https://i.pinimg.com/originals/8b/0c/2d/8b0c2d03a23d1c8a7e22a170f71a9f3c.jpg",
    ];

    const randomMeme = memes[Math.floor(Math.random() * memes.length)];

    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("Green")
          .setTitle("Here's a meme for you!")
          .setImage(randomMeme)
          .setFooter({
            text: `Requested by ${message.author.tag}`,
            iconURL: message.author.displayAvatarURL({ dynamic: true }),
          })
          .setTimestamp(),
      ],
    });
  },
};