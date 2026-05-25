/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "audit",
  aliases: ["auditlog", "modlog"],
  cooldown: 5, // 5-second cooldown
  category: "moderation",
  usage: "[action] [limit]",
  description: "Fetches the latest entries from the server's audit log.",
  args: false,
  vote: true,
  new: false,
  admin: false,
  owner: false, // Doesn't require bot owner permissions
  botPerms: ["ViewAuditLog"], // Bot needs "View Audit Log" permission
  userPerms: ["ViewAuditLog"], // User needs "View Audit Log" permission
  execute: async (client, message, args, emoji) => {
    try {
      const actionType = args[0]?.toUpperCase(); // Optional action type (e.g., "BAN", "KICK")
      const limit = parseInt(args[1], 10) || 10; // Limit for the number of entries to fetch

      if (limit > 25) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${emoji.no} **The maximum number of entries you can request is 25.**`)
              .setColor("Yellow"),
          ],
        });
      }

      // Fetch the audit logs
      const auditLogs = await message.guild.fetchAuditLogs({
        type: actionType || null, // Fetch logs of a specific type if provided
        limit,
      });

      const entries = auditLogs.entries.map((entry) => ({
        action: entry.action,
        executor: entry.executor.tag,
        target: entry.target?.tag || entry.target?.id || "Unknown",
        reason: entry.reason || "No reason provided",
        date: new Date(entry.createdTimestamp).toLocaleString(),
      }));

      if (entries.length === 0) {
        return message.reply({
          embeds: [
            new client.embed()
              .setDescription(`${emoji.no} **No recent moderation actions found.**`)
              .setColor("Yellow"),
          ],
        });
      }

      // Format the audit log entries for display
      const embedDescription = entries
        .map(
          (entry, index) =>
            `**${index + 1}.** Action: **${entry.action}**\nExecutor: **${entry.executor}**\nTarget: **${entry.target}**\nReason: **${entry.reason}**\nDate: **${entry.date}**`
        )
        .join("\n\n");

      // Send the audit log summary
      await message.channel.send({
        embeds: [
          new client.embed()
            .setTitle("🔍 Server Audit Logs")
            .setDescription(embedDescription)
            .setColor("Blue")
            .setFooter({
              text: `Requested by: ${message.author.tag}`,
              iconURL: message.author.displayAvatarURL(),
            })
            .setTimestamp(),
        ],
      });
    } catch (error) {
      console.error("Error fetching audit logs:", error);
      await message.reply({
        embeds: [
          new client.embed()
            .setDescription(`${emoji.no} **An error occurred while fetching the audit logs. Please try again later.**`)
            .setColor("Red"),
        ],
      });
    }
  },
};