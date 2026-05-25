/** @format
 * 
 * Trixo By Surya 
 * Version: 2.0 
 * © 2024 nightout 
 */

const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'prefix',
  aliases: [],
  cooldown: 5,
  category: 'config',
  usage: '<reset/newPrefix>',
  description: 'Set or reset the prefix for the bot.',
  args: true,
  vote: false,
  new: false,
  admin: false,
  owner: false,
  botPerms: [],
  userPerms: ['Administrator'], // User must have Administrator permission
  player: false,
  queue: false,
  inVoiceChannel: false,
  sameVoiceChannel: false,

  execute: async (client, message, args) => {
    const option = args[0].toLowerCase();

    // Validate prefix length
    if (option !== 'reset' && option.length > 5) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setDescription('❌ The prefix must be **5 characters or less**.')
            .setColor(0xFF0000),
        ],
      });
    }

    // Set or reset prefix
    let newPrefix;
    if (option === 'reset') {
      newPrefix = client.prefix;
      await client.db.pfx.delete(`${client.user.id}_${message.guild.id}`);
    } else {
      newPrefix = option;
      await client.db.pfx.set(`${client.user.id}_${message.guild.id}`, newPrefix);
    }

    // Send confirmation message
    message.reply({
      embeds: [
        new EmbedBuilder()
          .setDescription(`✅ **Prefix has been set to \`${newPrefix}\`**`)
          .setColor(0x57f287),
      ],
    });
  },
};