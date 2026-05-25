/** @format
 *
 * Trixo By Surya 
 * Version: 2.0
 * © 2024 Indians
 */

module.exports = {
  name: "ping",
  aliases: [],
  cooldown: "5", // Adds a cooldown to prevent spam.
  category: "information",
  usage: "",
  description: "Displays the bot's basic performance metrics (ping).",
  args: false,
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
  execute: async (client, message, args, emoji) => {
    // Initial embed to indicate data fetching
    const loadingEmbed = new client.embed()
      .setColor("#FFA500")
      .setDescription(`${emoji.cool} **Gathering data! Please wait...**`);

    const replyMessage = await message.reply({ embeds: [loadingEmbed] }).catch(() => null);
    if (!replyMessage) return; // Exit if reply fails

    // Calculate various latencies
    const msgLatency = replyMessage.createdAt - message.createdAt;
    const wsLatency = client.ws.ping;

    // Build the final embed
    const resultEmbed = new client.embed()
      .setColor("#00FF00") // Dynamic color for success
      .setDescription(
        `> ${emoji.link} - **WS Latency**: \`${wsLatency} ms\`\n` +
        `> ${emoji.message} - **Message Latency**: \`${msgLatency} ms\`\n`
      )
      .setThumbnail(client.user.displayAvatarURL())
      .setFooter({ text: "Made By Trixo's Team", iconURL: client.user.displayAvatarURL() });

    // Edit the initial reply with the final embed
    await replyMessage.edit({ embeds: [resultEmbed] }).catch(() => {});
  },
};