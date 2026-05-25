/** @format
 *
 * Trixo By Surya 
 * Version: 2.0
 * © 2024 Indians
 */

const { AttachmentBuilder } = require("discord.js");
const genButtons = require("@gen/playerButtons.js");
const { createCanvas, loadImage, registerFont } = require("canvas");
registerFont(`${process.cwd()}/assets/fonts/alka.ttf`, {
  family: "customFont",
});

module.exports = async (data, client, player) => {
  const primaryColor = "#1DB954"; // Spotify green
  const secondaryColor = "#FFFFFF"; // White for text
  const backgroundColor = "#191414"; // Spotify dark background

  const { title, author, duration, thumbnail, progress, producer, volume } =
    data;

  const botOwner = "Surya"; // Bot owner's name
  const botName = client.user.username; // Bot's name

  const Jimp = require("jimp");
  const image = await Jimp.read(thumbnail);
  let thumbnailBuffer = await image.getBufferAsync(Jimp.MIME_PNG);

  const thumbnailImage = await loadImage(thumbnailBuffer);

  const canvas = createCanvas(1280, 500);
  const ctx = canvas.getContext("2d");

  // Background
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Thumbnail (Rounded Corners)
  const thumbnailSize = 350;
  ctx.save();
  ctx.beginPath();
  ctx.arc(200, canvas.height / 2 - 50, thumbnailSize / 2, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(
    thumbnailImage,
    25,
    canvas.height / 2 - thumbnailSize / 2 - 50,
    thumbnailSize,
    thumbnailSize
  );
  ctx.restore();

  // Song Title
  ctx.fillStyle = secondaryColor;
  ctx.font = "bold 40px customFont";
  ctx.textAlign = "left";
  ctx.fillText(title, 400, 100, 800);

  // Author
  ctx.font = "30px customFont";
  ctx.fillStyle = primaryColor;
  ctx.fillText(`By: ${author}`, 400, 160, 800);

  // Producer
  ctx.fillStyle = secondaryColor;
  ctx.fillText(`Producer: ${producer}`, 400, 220, 800);

  // Progress Bar Background
  const progressBarWidth = 700;
  const progressBarHeight = 15;
  const progressX = 400;
  const progressY = 300;
  ctx.fillStyle = "#404040"; // Grey background
  ctx.fillRect(progressX, progressY, progressBarWidth, progressBarHeight);

  // Progress Bar Fill
  const progressFillWidth = (parseFloat(progress) / 100) * progressBarWidth;
  ctx.fillStyle = primaryColor;
  ctx.fillRect(progressX, progressY, progressFillWidth, progressBarHeight);

  // Time Indicators
  ctx.font = "20px customFont";
  ctx.fillStyle = secondaryColor;
  ctx.fillText("0:00", progressX, progressY + 40);
  ctx.textAlign = "right";
  ctx.fillText(duration, progressX + progressBarWidth, progressY + 40);

  // Volume
  ctx.textAlign = "left";
  ctx.fillStyle = secondaryColor;
  ctx.fillText(`Volume: ${volume}%`, 400, progressY + 80);

  // Branding (Bot Name & Owner)
  ctx.font = "bold 25px customFont";
  ctx.fillStyle = primaryColor;
  ctx.textAlign = "left";
  ctx.fillText(`Bot: ${botName}`, 400, canvas.height - 30);

  ctx.textAlign = "right";
  ctx.fillText(`Owner: ${botOwner}`, canvas.width - 20, canvas.height - 30);

  const buffer = canvas.toBuffer("image/png");

  const attachment = new AttachmentBuilder(buffer, {
    name: "spotify-card.png",
  });
  const embed = new client.embed()
    .setTitle(`${botName} is currently playing:`)
    .setImage(`attachment://${attachment.name}`);

  return [[embed], [attachment], [genButtons(client, player)[0]]];
};