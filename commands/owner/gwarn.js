const { PermissionsBitField } = require("discord.js");

module.exports = {
  name: "globalwarn",
  aliases: ["gwarn"],
  category: "owner",
  description: "Globally warns a user or bot across all servers the bot is in and sends a DM.",
  args: true,
  usage: "<@user | userID> [reason]",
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

    // **Reason for warning**
    const reason =
      args.slice(1).join(" ") ||
      "Engaging in harmful activities across multiple servers and violating Discord's guidelines.";

    // **Warning Message**
    const warningMessage = `⚠️ **Global Warning from TRIXO** ⚠️
    
Hello ${target.tag},

You have been globally warned across multiple servers where TRIXO is present due to the following reason:

**${reason}**

Please make sure to follow [Discord's Community Guidelines](https://discord.com/guidelines) and [Terms of Service](https://discord.com/terms). Violations may result in further actions, including temporary or permanent restrictions.

If you believe this was a mistake, please contact the server administrators where you were warned.

Regards,  
**TRIXO Moderation System**`;

    // **Track the servers where the user is warned**
    let warnedServers = [];

    // **Loop through all servers**
    for (const guild of client.guilds.cache.values()) {
      try {
        const member = await guild.members.fetch(target.id).catch(() => null);
        if (member) {
          warnedServers.push(guild.name);
        }
      } catch (error) {
        console.error(`Failed to fetch ${target.tag} in ${guild.name}:`, error);
      }
    }

    // **Send DM if possible**
    try {
      await target.send(warningMessage);
    } catch (error) {
      console.error(`Failed to DM ${target.tag}:`, error);
    }

    // **Confirm warning**
    if (warnedServers.length > 0) {
      message.reply(
        `✅ **${target.tag}** has been globally warned in **${warnedServers.length}** servers.\n` +
        `📌 A warning message was sent to their DMs.`
      );
    } else {
      message.reply(`❌ **${target.tag}** was not found in any servers where TRIXO is present.`);
    }
  },
};