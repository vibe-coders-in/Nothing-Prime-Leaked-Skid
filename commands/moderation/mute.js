module.exports = {
  name: "mute",
  aliases: ["timeout"],
  cooldown: 5,
  category: "moderation",
  usage: "<@user> <duration> [reason]",
  description: "Mutes (timeouts) a user in the server for a specified duration.",
  args: true,
  botPerms: ["ModerateMembers"],
  userPerms: ["ModerateMembers"], // Everyone can mute, but only short durations

  execute: async (client, message, args) => {
    const noEmoji = "❌";
    const yesEmoji = "✅";
    const botOwnerId = "965487712192843816"; // Replace with your bot owner's ID

    try {
      const target = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
      const durationString = args[1];
      const reason = args.slice(2).join(" ") || "No reason provided";

      if (!target) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **Please mention a valid user to mute.**`)
              .setColor("00FFFF"),
          ],
        });
      }

      // Prevent muting the bot owner
      if (target.id === botOwnerId) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **He is my owner, I can't mute them.**`)
              .setColor("00FFFF"),
          ],
        });
      }

      let timeoutMs;

      if (durationString) {
        // Function to parse duration
        function parseDuration(duration) {
          const regex = /^(\d+)(s|m|h|d|mo)$/; // Added 's' for seconds
          const match = duration.match(regex);

          if (!match) {
            return null; // Invalid format
          }

          const value = parseInt(match[1]);
          const unit = match[2];

          switch (unit) {
            case "s": return value * 1000; // Seconds
            case "m": return value * 60 * 1000; // Minutes
            case "h": return value * 60 * 60 * 1000; // Hours
            case "d": return value * 24 * 60 * 60 * 1000; // Days
            case "mo": return value * 30 * 24 * 60 * 60 * 1000; // Approximate months
            default: return null;
          }
        }

        timeoutMs = parseDuration(durationString);

        if (!timeoutMs) {
          return message.reply({
            embeds: [
              new client.embed()
                .setDescription(`${noEmoji} **Please provide a valid duration format (e.g., 10s, 10m, 2h, 1d, 1mo).**`)
                .setColor("00FFFF"),
            ],
          });
        }
      } else {
        timeoutMs = 7 * 24 * 60 * 60 * 1000; // Default: 7 days
      }

      // Check if the user can mute for long durations
      const canMuteLong = message.author.id === botOwnerId || message.member.permissions.has("ModerateMembers");

      // If not a mod, limit mute time to 60 seconds max
      if (!canMuteLong && timeoutMs > 60 * 1000) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **You can only mute users for up to 60 seconds.**`)
              .setColor("00FFFF"),
          ],
        });
      }

      if (!target.moderatable) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **I cannot mute this user. Ensure my role is higher and I have sufficient permissions.**`)
              .setColor("00FFFF"),
          ],
        });
      }

      await target.timeout(timeoutMs, reason);

      await message.channel.send({
        embeds: [
          new client.embed()
            .setTitle(`${yesEmoji} **User Timed Out**`)
            .setDescription(
              `**${target.user.tag}** has been muted for **${durationString || "7 days"}**.\n\n**Reason:** ${reason}\n**Muted by:** ${message.author.tag}`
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
      console.error("Error executing the mute command:", error);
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