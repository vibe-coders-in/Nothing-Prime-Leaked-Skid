/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "kick",
  aliases: ["kickuser"],
  cooldown: 5,
  category: "moderation",
  usage: "<@user> [reason]",
  description: "Kicks a user from the server with advanced notifications.",
  args: true,
  vote: false,
  new: false,
  admin: false,
  owner: false,
  botPerms: ["KickMembers"],
  userPerms: ["KickMembers"],

  execute: async (client, message, args) => {
    const noEmoji = "<a:Cross:1332825347791786026>";
    const yesEmoji = "<a:tickk:1305720335898935432>";

    try {
      // Get the target user
      const target = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
      const reason = args.slice(1).join(" ") || "No reason provided";

      if (!target) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **Please mention a valid user to kick.**`)
              .setColor("#FF0000"),
          ],
        });
      }

      if (!target.kickable) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **I cannot kick this user. Ensure my role is higher and I have sufficient permissions.**`)
              .setColor("#FF0000"),
          ],
        });
      }

      if (message.member.roles.highest.position <= target.roles.highest.position) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **You cannot kick someone with a higher or equal role.**`)
              .setColor("#FF0000"),
          ],
        });
      }

      // DM the user before kicking
      try {
        await target.send({
          embeds: [
            new client.embed()
              .setTitle("🚫 **You have been kicked!**")
              .setDescription(
                `You have been kicked from **${message.guild.name}**.\n\n**Reason:** ${reason}\n\nIf you believe this is a mistake, contact the server staff.`
              )
              .setColor("#FF5555")
              .setFooter({
                text: `Kicked by: ${message.author.tag}`,
                iconURL: message.author.displayAvatarURL(),
              })
              .setThumbnail(message.author.displayAvatarURL())
              .setTimestamp(),
          ],
        });
      } catch (err) {
        console.log("Could not DM the kicked user.");
      }

      // Kick the user
      await target.kick({ reason });

      // Confirmation message in the channel
      await message.channel.send({
        embeds: [
          new client.embed()
            .setTitle(`${yesEmoji} **User Kicked Successfully**`)
            .setDescription(
              `**${target.user.tag}** has been kicked from the server.\n\n**Reason:** ${reason}\n**Kicked by:** ${message.author.tag}`
            )
            .setColor("#4CAF50")
            .setThumbnail(target.user.displayAvatarURL())
            .setFooter({
              text: `Action by: ${message.author.tag}`,
              iconURL: message.author.displayAvatarURL(),
            })
            .setTimestamp(),
        ],
      });
    } catch (error) {
      console.error("Error executing the kick command:", error);
      return message.reply({
        embeds: [
          new client.embed()
            .setDescription(`${noEmoji} **An error occurred while executing this command. Please try again later.**`)
            .setColor("#FF0000"),
        ],
      });
    }
  },
};