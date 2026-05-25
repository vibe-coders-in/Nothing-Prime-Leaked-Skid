/** @format
 *
 * Trixo By Surya
 * Version: 2.0
 * © 2024 Indians
 */

const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = (client, player, number = 5) => {
  const isPaused = player.shoukaku.paused; // Check if the player is paused
  const autoplayEnabled = player.data.get("autoplay"); // Check autoplay status

  const row = new ActionRowBuilder();

  // Define the buttons
  const buttons = [
    new ButtonBuilder()
      .setCustomId(`${player.guildId}previous`)
      .setStyle(ButtonStyle.Secondary)
      .setEmoji("<a:blue_left:1323573462383464521>"), // Custom emoji for previous

    new ButtonBuilder()
      .setCustomId(`${player.guildId}play_pause`)
      .setStyle(ButtonStyle.Secondary)
      .setEmoji(isPaused ? "<:trixo_play:1323571748808949862>" : "<:trixo_pause:1323571730370789407>"), 
    // Dynamically switch between play and pause emojis

    new ButtonBuilder()
      .setCustomId(`${player.guildId}skip`)
      .setStyle(ButtonStyle.Secondary)
      .setEmoji("<a:blue_right:1323573454662012997>"), // Custom emoji for skip

    new ButtonBuilder()
      .setCustomId(`${player.guildId}autoplay`)
      .setStyle(autoplayEnabled ? ButtonStyle.Success : ButtonStyle.Secondary)
      .setEmoji("<:trixo_autoplay:1323574834315268137>"), // Custom emoji for autoplay

    new ButtonBuilder()
      .setCustomId(`${player.guildId}stop`)
      .setStyle(ButtonStyle.Danger)
      .setEmoji("<:red_cross:1323594024606498928>"), // Custom emoji for stop
  ];

  // Add buttons dynamically based on the `number` parameter
  switch (number) {
    case 5:
      row.addComponents(buttons[0], buttons[1], buttons[2], buttons[3], buttons[4]);
      break;
    case 4:
      row.addComponents(buttons[0], buttons[1], buttons[2], buttons[4]);
      break;
    case 3:
      row.addComponents(buttons[1], buttons[2], buttons[4]);
      break;
    default:
      throw new Error("Invalid number of buttons requested!");
  }

  // Return the action row containing the buttons
  return [row];
};