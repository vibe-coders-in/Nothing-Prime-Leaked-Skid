/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "purgecontants",
  aliases: ["pc", "purgecontant"],
  cooldown: 5, // 5-second cooldown
  category: "moderation",
  usage: "<message>",
  description: "Purges messages containing a specific keyword or phrase.",
  args: true, // This command needs a message argument
  vote: false,
  new: false,
  admin: false,
  owner: false, // Doesn't require bot owner permissions
  botPerms: ["ManageMessages"], // The bot needs "Manage Messages" permission
  userPerms: ["ManageMessages"], // The user needs "Manage Messages" permission
  execute: async (client, message, args, emoji) => {
    try {
      const searchString = args.join(" ").toLowerCase();

      if (!searchString) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`<a:Cross:1332825347791786026> **Please provide a keyword or phrase to search for.**`)
              .setColor("Yellow"),
          ],
        });
      }

      // Fetch messages in the channel (up to 100)
      const messages = await message.channel.messages.fetch({ limit: 100 });

      // Filter messages based on whether they contain the search string (case-insensitive)
      const messagesToDelete = messages.filter(
        (msg) =>
          msg.content.toLowerCase().includes(searchString) && 
          !msg.author.bot && // User messages containing the search string
          msg.id !== message.id // Ensure the command message is not deleted
      );

      // If no messages to delete
      if (messagesToDelete.size === 0) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`<a:Cross:1332825347791786026>  **No messages containing "${searchString}" were found.**`)
              .setColor("Cyan"),
          ],
        });
      }

      // Delete the selected messages
      await message.channel.bulkDelete(messagesToDelete, true);

      // Send confirmation message in the chat
      await message.channel.send({
        embeds: [
          new client.embed()
            .setDescription(`<a:tickkk:1332825342012035213>  **Purged messages containing "${searchString}".**`)
            .setColor("Cyan")
            .setFooter({
              text: `Action performed by: ${message.author.tag}`,
              iconURL: message.author.displayAvatarURL(),
            })
            .setTimestamp(),
        ],
      });
    } catch (error) {
      console.error("Error executing the purgecontants command:", error);
      await message.reply({
        embeds: [
          new client.embed()
            .setDescription(`<a:Cross:1332825347791786026>  **An error occurred while executing this command. Please try again later.**`)
            .setColor("Cyan"),
        ],
      });
    }
  },
};