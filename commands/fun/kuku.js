/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");
const axios = require("axios");

module.exports = {
  name: "laat",
  aliases: ["kuku", "fun-kick"],
  cooldown: "5",
  category: "fun",
  usage: "<@user>",
  description: "Kick someone for fun with a random GIF!",
  args: true,
  vote: false,
  new: false,
  admin: false,
  owner: false,
  botPerms: [],
  userPerms: [],
  execute: async (client, message, args) => {
    const target = message.mentions.users.first();

    if (!target) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("Red")
            .setDescription("❌ You need to mention someone to 'kick'!"),
        ],
      });
    }

    if (target.id === message.author.id) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("Yellow")
            .setDescription("🤔 You can't kick yourself!"),
        ],
      });
    }

    try {
      // Fetch random kick GIF from an API
      const response = await axios.get(
        "https://api.tenor.com/v1/search?q=anime-kick&key=LIVDSRZULELA&limit=50"
      );
      const gifs = response.data.results;
      const randomGif = gifs[Math.floor(Math.random() * gifs.length)].media[0].gif.url;

      const embed = new EmbedBuilder()
        .setTitle(`${message.author.username} kicked ${target.username} for fun!`)
        .setColor("Blue")
        .setDescription("Ouch! That looked painful!")
        .setImage(randomGif)
        .setFooter({
          text: `Requested by ${message.author.tag}`,
          iconURL: message.author.displayAvatarURL({ dynamic: true }),
        })
        .setTimestamp();

      await message.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("Red")
            .setDescription("❌ Failed to fetch a kick GIF. Please try again later."),
        ],
      });
    }
  },
};