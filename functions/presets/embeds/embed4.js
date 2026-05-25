/** @format
 *
 * Trixo By Surya
 * Version: 2.0
 * © 2024 Indians
 */

const genButtons = require("@gen/playerButtons.js");
const { AttachmentBuilder } = require("discord.js");

module.exports = async (data, client, player) => {
  const title = data.title;
  const author = data.author;
  const duration = data.duration;
  const thumbnail = data.thumbnail;

  // Custom design for a music card
  const musicCard = new AttachmentBuilder(
    `https://some-api-or-service-to-generate-music-card.com?title=${encodeURIComponent(title)}&author=${encodeURIComponent(author)}&duration=${duration}&thumbnail=${encodeURIComponent(thumbnail)}`, 
    { name: "music-card.png" }
  );

  // Optional: Generate and add a progress bar animation (or static image)
  const progressBar = new AttachmentBuilder("https://your-progress-bar-url.com", { name: "progress.gif" });

  // Return the music card and the progress bar
  return [
    [],  // No embed, just an image card
    [musicCard],  // The custom music card
    [genButtons(client, player, 5)[0], progressBar]  // Player buttons with progress bar
  ];
};