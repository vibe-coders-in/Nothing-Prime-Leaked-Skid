/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "uptime",
  aliases: ["botuptime" ,"up"],
  cooldown: 5,
  category: "information",
  usage: "",
  description: "Displays the bot's uptime.",
  args: false,

  execute: async (client, message, args) => {
    try {
      // Convert uptime from milliseconds to a readable format
      const totalSeconds = Math.floor(client.uptime / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      const uptime = `${days}d ${hours}h ${minutes}m ${seconds}s`;

      await message.reply({
        embeds: [
          new client.embed()
            .setTitle("Trixo's Uptime")
            .setDescription(`**The bot has been online for:**\n\`${uptime}\``)
            .setColor("00FFFF")
            .setFooter({
              text: `Requested by: ${message.author.tag}`,
              iconURL: message.author.displayAvatarURL(),
            })
            .setTimestamp(),
        ],
      });
    } catch (error) {
      console.error("Error executing the uptime command:", error);
      await message.reply({
        embeds: [
          new client.embed()
            .setDescription("❌ **An error occurred while fetching the uptime. Please try again later.**")
            .setColor("00FFFF"),
        ],
      });
    }
  },
};