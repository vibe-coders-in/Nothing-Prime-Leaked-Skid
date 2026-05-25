const { PermissionsBitField } = require("discord.js");

module.exports = {
  name: "roleall",
  aliases: ["giveroleall", "removeroleall"],
  category: "moderation",
  description: "Gives or removes a role from all server members.",
  args: true,
  usage: "<add | remove> <roleID>",
  execute: async (client, message, args) => {
    // **Check Permissions**
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
      return message.reply("❌ You need the 'Manage Roles' permission to use this command.");
    }

    if (!message.guild.members.me.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
      return message.reply("❌ I need the 'Manage Roles' permission to perform this action.");
    }

    if (!args[0] || !["add", "remove"].includes(args[0].toLowerCase())) {
      return message.reply("❌ Usage: `!roleall <add | remove> <roleID>`");
    }

    const action = args[0].toLowerCase();
    const roleId = args[1];
    const role = message.guild.roles.cache.get(roleId);

    if (!role) return message.reply("❌ Please provide a valid role ID.");

    // **Fetch all members if cache is incomplete**
    await message.guild.members.fetch();

    let members = message.guild.members.cache.filter(m => !m.user.bot);
    if (members.size === 0) return message.reply("❌ No members found to modify.");

    // **Ensure role hierarchy is respected**
    if (message.guild.members.me.roles.highest.position <= role.position) {
      return message.reply("❌ I cannot manage this role because it's higher than my highest role.");
    }

    if (message.member.roles.highest.position <= role.position) {
      return message.reply("❌ You cannot manage a role that is equal to or higher than your highest role.");
    }

    message.reply(`⏳ Processing **${members.size}** members. This may take some time...`);

    let count = 0;
    for (const member of members.values()) {
      try {
        if (action === "add" && !member.roles.cache.has(roleId)) {
          await member.roles.add(role);
          count++;
        } else if (action === "remove" && member.roles.cache.has(roleId)) {
          await member.roles.remove(role);
          count++;
        }
      } catch (error) {
        console.error(`Failed to modify role for ${member.user.tag}:`, error);
      }
    }

    message.channel.send(`✅ **${count}** members have been updated with the role **${role.name}**.`);
  },
};