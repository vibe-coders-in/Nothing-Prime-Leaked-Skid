/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "unban",
  aliases: ["unbanuser"],
  cooldown: 5, // 5-second cooldown
  category: "moderation",
  usage: "<userID> [reason]",
  description: "Unbans a user from the server and logs the action.",
  args: true,
  vote: false,
  new: false,
  admin: false,
  owner: false, // Doesn't require bot owner permissions
  botPerms: ["BanMembers"], // Bot needs "Ban Members" permission
  userPerms: ["BanMembers"], // User needs "Ban Members" permission
  execute: async (client, message, args, emoji) => {
    try {
      const userID = args[0];
      const reason = args.slice(1).join(" ") || "No reason provided";

      if (!userID || isNaN(userID)) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${emoji.no} **Please provide a valid user ID to unban.**`)
              .setColor("Yellow"),
          ],
        });
      }

      // Fetch the banned user list
      const bans = await message.guild.bans.fetch();
      const bannedUser = bans.get(userID);

      if (!bannedUser) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${emoji.no} **This user is not banned or the ID is invalid.**`)
              .setColor("Yellow"),
          ],
        });
      }

      // Unban the user
      await message.guild.members.unban(userID, reason);

      // Confirmation message in the current channel
      await message.channel.send({
        embeds: [
          new client.embed()
            .setTitle("🟢 User Unbanned")
            .setDescription(`**${bannedUser.user.tag}** has been unbanned.\n**Reason**: ${reason}`)
            .setColor("Green")
            .setFooter({
              text: `Action performed by: ${message.author.tag}`,
              iconURL: message.author.displayAvatarURL(),
            })
            .setTimestamp(),
        ],
      });

      // Attempt to DM the unbanned user
      await bannedUser.user.send({
        embeds: [
          new client.embed()
            .setTitle("🟢 You have been unbanned")
            .setDescription(`**Server**: ${message.guild.name}\n**Reason**: ${reason}`)
            .setColor("Green")
            .setTimestamp(),
        ],
      }).catch(() => console.log("Could not DM the unbanned user."));

    } catch (error) {
      console.error("Error executing the unban command:", error);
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