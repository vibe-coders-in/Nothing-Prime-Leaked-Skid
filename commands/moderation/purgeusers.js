/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "purgeuser",
  aliases: ["pu"],
  cooldown: 5, // 5-second cooldown
  category: "moderation",
  usage: "<@user>",
  description: "Purges messages from a mentioned user, as well as the user's own command message.",
  args: true, // This command needs a user argument
  vote: false,
  new: false,
  admin: false,
  owner: false, // Doesn't require bot owner permissions
  botPerms: ["ManageMessages"], // The bot needs "Manage Messages" permission
  userPerms: ["ManageMessages"], // The user needs "Manage Messages" permission
  execute: async (client, message, args, emoji) => {
    try {
      // Get the mentioned user or resolve a user by ID
      const target = message.mentions.members.first() || message.guild.members.cache.get(args[0]);

      if (!target) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${emoji.no} **Please mention a valid user to purge their messages.**`)
              .setColor("Yellow"),
          ],
        });
      }

      // Fetch the last 100 messages in the channel
      const messages = await message.channel.messages.fetch({ limit: 100 });

      // Filter messages to delete those sent by the mentioned user or the command message itself
      const messagesToDelete = messages.filter(
        (msg) => msg.author.id === target.id || msg.author.id === message.author.id
      );

      // If there are no messages to delete
      if (messagesToDelete.size === 0) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${emoji.no} **No messages from this user to purge or this user hasn't sent any recent messages.**`)
              .setColor("Yellow"),
          ],
        });
      }

      // Delete the selected messages
      await message.channel.bulkDelete(messagesToDelete, true);

      // Send confirmation message in the chat
      await message.channel.send({
        embeds: [
          new client.embed()
            .setDescription(`${emoji.check} **Purged messages from ${target.user.tag} and your command message.**`)
            .setColor("Green")
            .setFooter({
              text: `Action performed by: ${message.author.tag}`,
              iconURL: message.author.displayAvatarURL(),
            })
            .setTimestamp(),
        ],
      });
    } catch (error) {
      console.error("Error executing the purgeuser command:", error);
      await message.reply({
        embeds: [
          new client.embed()
            .setDescription(`${emoji.no} **An error occurred while executing this command. Please try again later.**`)
            .setColor("Red"),
        ],
      });
    }
  },
};