/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");
const axios = require("axios");

module.exports = {
  name: "slap",
  aliases: [],
  cooldown: "5",
  category: "fun",
  usage: "<@user>",
  description: "Slap someone with a random GIF!",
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
            .setDescription("❌ You need to mention someone to slap!"),
        ],
      });
    }

    if (target.id === message.author.id) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("Yellow")
            .setDescription("🤔 You can't slap yourself!"),
        ],
      });
    }

    try {
      // Fetch random slap GIF from an API
      const response = await axios.get(
        "https://api.tenor.com/v1/search?q=anime-slap&key=LIVDSRZULELA&limit=50"
      );
      const gifs = response.data.results;
      const randomGif = gifs[Math.floor(Math.random() * gifs.length)].media[0].gif.url;

      const embed = new EmbedBuilder()
        .setTitle(`${message.author.username} slapped ${target.username}!`)
        .setColor("Blue")
        .setDescription("Ouch! That must have hurt!")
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
            .setDescription("❌ Failed to fetch a slap GIF. Please try again later."),
        ],
      });
    }
  },
};