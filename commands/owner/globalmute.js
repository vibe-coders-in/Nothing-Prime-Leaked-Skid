const { PermissionsBitField, time } = require("discord.js");

module.exports = {
  name: "globalmute",
  aliases: ["gmute"],
  category: "owner",
  description: "Globally mutes (timeouts) a user across all servers where TRIXO is present.",
  args: true,
  usage: "<@user | userID> [duration] [reason]",
  execute: async (client, message, args) => {
    // **Check if the user is the bot owner**
    const botOwners = ["965487712192843816"]; // Replace with actual bot owner IDs
    if (!botOwners.includes(message.author.id)) {
      return message.reply("❌ Only the bot owner can use this command.");
    }

    // **Get the target user/bot**
    const target =
      message.mentions.users.first() || (await client.users.fetch(args[0]).catch(() => null));

    if (!target) return message.reply("❌ Please mention a valid user or provide a user ID.");

    // **Duration for mute**
    let duration = args[1] || "10m"; // Default mute duration: 10 minutes
    const timeMs = parseDuration(duration);
    if (!timeMs) return message.reply("❌ Invalid duration format. Example: `10m`, `1h`, `24h`.");

    // **Reason for mute**
    const reason =
      args.slice(2).join(" ") ||
      "Engaging in harmful activities across multiple servers and violating Discord's guidelines.";

    // **Mute Message**
    const muteMessage = `🔇 **Global Mute from TRIXO** 🔇
    
Hello ${target.tag},

You have been globally muted (timed out) across multiple servers where TRIXO is present.

**Duration:** ${duration}  
**Reason:** ${reason}

During this period, you will not be able to send messages, speak in voice channels, or react to messages.

Please follow [Discord's Community Guidelines](https://discord.com/guidelines) and [Terms of Service](https://discord.com/terms). Further violations may result in permanent restrictions.

If you believe this was a mistake, please contact the server administrators.

Regards,  
**TRIXO Moderation System**`;

    // **Track the servers where the user is muted**
    let mutedServers = [];
    let failedServers = [];

    // **Loop through all servers**
    for (const guild of client.guilds.cache.values()) {
      try {
        const member = await guild.members.fetch(target.id).catch(() => null);
        if (member) {
          // **Check bot permissions**
          const botMember = await guild.members.fetch(client.user.id);
          if (!botMember.permissions.has(PermissionsBitField.Flags.ModerateMembers)) {
            failedServers.push(guild.name);
            continue;
          }

          // **Apply Timeout (Mute)**
          await member.timeout(timeMs, reason);
          mutedServers.push(guild.name);
        }
      } catch (error) {
        console.error(`Failed to mute ${target.tag} in ${guild.name}:`, error);
        failedServers.push(guild.name);
      }
    }

    // **Send DM if possible**
    try {
      await target.send(muteMessage);
    } catch (error) {
      console.error(`Failed to DM ${target.tag}:`, error);
    }

    // **Confirm Mute**
    if (mutedServers.length > 0) {
      message.reply(
        `✅ **${target.tag}** has been globally muted in **${mutedServers.length}** servers.\n` +
        `📌 A mute message was sent to their DMs.`
      );
    } else {
      message.reply(`❌ **${target.tag}** was not found or could not be muted in any servers where TRIXO is present.`);
    }

    if (failedServers.length > 0) {
      message.reply(`⚠️ TRIXO lacks permissions to mute in the following servers:\n${failedServers.join(", ")}`);
    }
  },
};

// **Helper Function: Convert Duration to Milliseconds**
function parseDuration(input) {
  const regex = /^(\d+)([smhd])$/;
  const match = input.match(regex);
  if (!match) return null;

  const value = parseInt(match[1], 10);
  const unit = match[2];

  const multipliers = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  return value * (multipliers[unit] || 0);
}