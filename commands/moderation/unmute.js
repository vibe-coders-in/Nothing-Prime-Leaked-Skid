/** @format
 *
 * Trixo Is Love 
 * Version: 2.0
 * © 2024 Indians
 */

module.exports = {
  name: "unmute",
  aliases: ["untimeout"],
  cooldown: 5,
  category: "moderation",
  usage: "<@user> [reason]",
  description: "Removes the timeout from a user.",
  args: true,
  owner: false,
  botPerms: ["ModerateMembers"],
  userPerms: ["ModerateMembers"],

  execute: async (client, message, args) => {
    const noEmoji = "❌";
    const yesEmoji = "✅";

    try {
      const target = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
      const reason = args.slice(1).join(" ") || "No reason provided";

      if (!target) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **Please mention a valid user to unmute.**`)
              .setColor("00FFFF"),
          ],
        });
      }

      if (target.communicationDisabledUntilTimestamp === null) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${noEmoji} **This user is not muted.**`)
              .setColor("00FFFF"),
          ],
        });
      }

      await target.timeout(null, reason);

      await message.channel.send({
        embeds: [
          new client.embed()
            .setTitle(`${yesEmoji} **User Unmuted**`)
            .setDescription(
              `**${target.user.tag}** has been unmuted.\n\n**Reason:** ${reason}\n**Unmuted by:** ${message.author.tag}`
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
      console.error("Error executing the unmute command:", error);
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