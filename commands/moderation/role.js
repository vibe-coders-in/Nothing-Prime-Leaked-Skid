const { PermissionsBitField } = require("discord.js");

module.exports = {
  name: "role",
  aliases: [],
  category: "moderation",
  description: "Toggles a role for a specific user (adds if they don't have it, removes if they do).",
  args: true,
  usage: "<@user | userID> <@role | roleID>",
  execute: async (client, message, args) => {
    // **Check User & Bot Permissions**
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
      return message.reply("❌ You need the 'Manage Roles' permission to use this command.");
    }

    if (!message.guild.members.me.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
      return message.reply("❌ I need the 'Manage Roles' permission to perform this action.");
    }

    // **Validate Arguments**
    const user = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
    const role = message.mentions.roles.first() || message.guild.roles.cache.get(args[1]);

    if (!user) return message.reply("❌ Please mention a valid user or provide a valid user ID.");
    if (!role) return message.reply("❌ Please mention a valid role or provide a valid role ID.");

    // **Ensure role hierarchy is respected**
    if (message.guild.members.me.roles.highest.position <= role.position) {
      return message.reply("❌ I cannot manage this role because it's higher than my highest role.");
    }

    if (message.member.roles.highest.position <= role.position) {
      return message.reply("❌ You cannot manage a role that is equal to or higher than your highest role.");
    }

    try {
      if (user.roles.cache.has(role.id)) {
        await user.roles.remove(role);
        message.reply(`✅ Removed the **${role.name}** role from ${user}.`);
      } else {
        await user.roles.add(role);
        message.reply(`✅ Added the **${role.name}** role to ${user}.`);
      }
    } catch (error) {
      console.error(`Failed to modify role for ${user.user.tag}:`, error);
      message.reply("❌ An error occurred while modifying the role.");
    }
  },
};