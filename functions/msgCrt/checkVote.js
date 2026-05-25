/** @format
 *
 * TRIXO IS LOVE 
 * Version: 2.0
 * © 2024 TRIXO
 */

const fetch = require('node-fetch'); // Ensure you have node-fetch installed

module.exports = async (message, command, client = message.client) => {
  // Check if the necessary properties are available
  if (!client.vote || !client.topGgAuth) return false;

  let voted = false;

  try {
    // Fetch the voting status from Top.gg API
    const res = await fetch(
      `https://top.gg/api/bots/1297652668520595536/check?userId=${message.author.id}`,
      {
        method: "GET",
        headers: {
          Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyOTc2NTI2Njg1MjA1OTU1MzYiLCJib3QiOnRydWUsImlhdCI6MTczNzEzNTg4Mn0.pgTxIxPcSR7Q7ZVVFqvIEu5DUwKjDqAaPH9nCUchry4",
        },
      }
    );

    // Log the response status for debugging
    console.log(`Response status: ${res.status}`);

    // Check if the response is okay
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    // Parse the JSON response
    const json = await res.json();
    voted = json?.voted > 0; // Check if the user has voted
  } catch (err) {
    // Log any errors that occur during the fetch
    client.log(`Error checking vote status: ${err}`);
    return false; // Deny access if there's an error
  }

  // If the user has not voted, send a reply and deny access
  if (!voted) {
    try {
      await message.reply({
        embeds: [
          new client.embed()
            .setDescription{
              `**Only my Voter/s can use this command**\n` +
              `[Click to vote me](https://top.gg/bot/1297652668520595536/vote)`
            }
            .setColor('#FF0000') // Optional: Set a color for the embed
        ],
      });
    } catch (replyError) {
      // Log any errors that occur while sending the reply
      client.log(`Failed to send reply: ${replyError}`);
    }
    return false; // User has not voted, command usage is denied
  }

  return true; // User has voted, command usage is allowed
};