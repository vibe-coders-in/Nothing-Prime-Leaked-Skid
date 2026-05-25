/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { EmbedBuilder } = require("discord.js");
const fetch = require("node-fetch");

module.exports = {
  name: "tackle",
  aliases: ["body-slam", "tackling"],
  cooldown: "5",
  category: "fun",
  usage: "",
  description: "Send a random tackle GIF to a user.",
  args: true,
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
  execute: async (client, message, args) => {
    const userToTackle = message.mentions.users.first() || message.author;

    // Fetch a random tackle GIF from Tenor API
    try {
      const response = await fetch("https://api.tenor.com/v1/search?q=tackle&key=LIVDSRZULELA&limit=1");
      const data = await response.json();

      // If no GIF is found, send an error message
      if (!data.results || data.results.length === 0) {
        return message.reply({
          embeds: [
            new EmbedBuilder()
              .setColor("Red")
              .setDescription("❌ No tackle GIF found. Please try again later."),
          ],
        });
      }

      // Get the first result
      const tackleGif = data.results[0].media[0].gif.url;

      // Create and send the embed with the GIF
      const tackleEmbed = new EmbedBuilder()
        .setColor("Green")
        .setTitle(`${message.author.username} tackles ${userToTackle.username}`)
        .setImage(tackleGif)
        .setFooter({
          text: `Requested by ${message.author.tag}`,
          iconURL: message.author.displayAvatarURL({ dynamic: true }),
        })
        .setTimestamp();

      await message.reply({ embeds: [tackleEmbed] });
    } catch (error) {
      console.error(error);
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("Red")
            .setDescription("❌ Failed to fetch a tackle GIF. Please try again later."),
        ],
      });
    }
  },
};