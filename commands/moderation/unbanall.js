const { PermissionsBitField } = require("discord.js");

module.exports = {
  name: "unbanall",
  category: "moderation",
  description: "Unbans all banned users from the server.",
  execute: async (client, message) => {
    // **Permission Check**
    if (!message.member.permissions.has(PermissionsBitField.Flags.BanMembers)) {
      return message.reply("❌ You need the 'Ban Members' permission to use this command.");
    }

    if (!message.guild.members.me.permissions.has(PermissionsBitField.Flags.BanMembers)) {
      return message.reply("❌ I need the 'Ban Members' permission to unban users.");
    }

    try {
      // **Fetch Ban List**
      const bans = await message.guild.bans.fetch();
      if (bans.size === 0) return message.reply("✅ There are no banned users in this server.");

      // **Confirmation Step**
      const confirmMessage = await message.reply(`⚠️ Are you sure you want to unban **${bans.size}** users? Reply with \`yes\` to confirm.`);
      const filter = (m) => m.author.id === message.author.id && m.content.toLowerCase() === "yes";

      message.channel.awaitMessages({ filter, max: 1, time: 15000, errors: ["time"] })
        .then(async () => {
          confirmMessage.delete();
          message.reply(`⏳ Unbanning **${bans.size}** users. This may take some time...`);

          // **Bulk Unban Process**
          const results = await Promise.allSettled(bans.map(ban => message.guild.bans.remove(ban.user.id)));

          const successCount = results.filter(res => res.status === "fulfilled").length;
          const failCount = results.length - successCount;

          message.channel.send(`✅ Successfully unbanned **${successCount}** users. ${failCount > 0 ? `❌ Failed to unban ${failCount} users.` : ""}`);
        })
        .catch(() => {
          message.reply("❌ Unban process canceled (No response).");
        });
    } catch (error) {
      console.error("Failed to unban users:", error);
      message.reply("❌ An error occurred while unbanning users.");
    }
  },
};