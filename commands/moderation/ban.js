/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "ban",
  aliases: ["banuser"],
  cooldown: 5,
  category: "moderation",
  usage: "<@user> [reason]",
  description: "Bans a user from the server with advanced notifications.",
  args: true,
  vote: false,
  new: false,
  admin: false,
  owner: false,
  botPerms: ["BanMembers"],
  userPerms: ["BanMembers"],

  execute: async (client, message, args) => {
    const noEmoji = "<a:Cross:1332825347791786026>";
    const yesEmoji = "<a:tickkk:1332825342012035213>";

    try {
      // Get the target user
      const target = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
      const reason = args.slice(1).join(" ") || "No reason provided";

      if (!target) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **Please mention a valid user to ban.**`)
              .setColor("00FFFF"),
          ],
        });
      }

      if (!target.bannable) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **I cannot ban this user. Ensure my role is higher and I have sufficient permissions.**`)
              .setColor("00FFFF"),
          ],
        });
      }

      if (message.member.roles.highest.position <= target.roles.highest.position) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **You cannot ban someone with a higher or equal role.**`)
              .setColor("00FFFF"),
          ],
        });
      }

      // DM the user before banning
      try {
        await target.send({
          embeds: [
            new client.embed()
              .setTitle("🚫 **You have been banned!**")
              .setDescription(
                `You have been banned from **${message.guild.name}**.\n\n**Reason:** ${reason}\n\nIf you believe this is a mistake, contact the server staff.`
              )
              .setColor("#00FFFF")
              .setFooter({
                text: `Banned by: ${message.author.tag}`,
                iconURL: message.author.displayAvatarURL(),
              })
              .setThumbnail(message.author.displayAvatarURL())
              .setTimestamp(),
          ],
        });
      } catch (err) {
        console.log("Could not DM the banned user.");
      }

      // Ban the user
      await target.ban({ reason });

      // Confirmation message in the channel
      await message.channel.send({
        embeds: [
          new client.embed()
            .setTitle(`${yesEmoji} **User Banned Successfully**`)
            .setDescription(
              `**${target.user.tag}** has been banned from the server.\n\n**Reason:** ${reason}\n**Banned by:** ${message.author.tag}`
            )
            .setColor("00FFFF")
            .setThumbnail(target.user.displayAvatarURL())
            .setFooter({
              text: `Action by: ${message.author.tag}`,
              iconURL: message.author.displayAvatarURL(),
            })
            .setTimestamp(),
        ],
      });
    } catch (error) {
      console.error("Error executing the ban command:", error);
      return message.reply({
        embeds: [
          new client.embed()
            .setDescription(`${noEmoji} **An error occurred while executing this command. Please try again later.**`)
            .setColor("00FFFF"),
        ],
      });
    }
  },
};