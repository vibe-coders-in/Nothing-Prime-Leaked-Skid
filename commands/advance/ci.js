const { EmbedBuilder, PermissionsBitField } = require("discord.js");

module.exports = {
  name: "channelinfo",
  aliases: ["ci"],
  category: "advance",
  description: "Displays detailed information about a channel.",
  permissions: [PermissionsBitField.Flags.SendMessages],

  execute: async (client, message, args) => {
    // Get the channel ID from the arguments or default to the current channel
    const channelId = args[0] || message.channel.id;

    if (!channelId) {
      return message.channel.send("Please provide a valid channel ID.");
    }

    const channel = message.guild.channels.cache.get(channelId);
    if (!channel) {
      return message.channel.send("Channel not found.");
    }

    // Ensure bot has permission to view channel details
    if (!message.guild.members.me.permissions.has(PermissionsBitField.Flags.ViewChannel)) {
      return message.channel.send("I do not have permission to fetch channel details.");
    }

    // Fetch additional channel info
    const channelName = channel.name;
    const channelType = channel.type;
    const channelCreatedAt = `<t:${Math.floor(channel.createdTimestamp / 1000)}:F>`;
    const channelTopic = channel.topic || "No topic set.";
    const channelNSFW = channel.nsfw ? "Yes" : "No";
    const channelPosition = channel.position;
    const channelPermissions = channel.permissionsFor(message.guild.members.me)?.toArray().join(", ") || "None";

    const embed = new EmbedBuilder()
      .setColor("#3498db")  // You can adjust the color as you like
      .setTitle("Channel Information")
      .addFields(
        { name: "Channel Name", value: `**${channelName}**`, inline: false },
        { name: "Channel ID", value: `\`${channel.id}\``, inline: false },
        { name: "Channel Type", value: `\`${channelType}\``, inline: true },
        { name: "Created At", value: channelCreatedAt, inline: false },
        { name: "Topic", value: channelTopic, inline: false },
        { name: "NSFW", value: channelNSFW, inline: true },
        { name: "Position", value: `${channelPosition}`, inline: false },
        { name: "Permissions", value: channelPermissions, inline: false }
      )
      .setFooter({ text: `Requested by ${message.author.tag}`, iconURL: message.author.displayAvatarURL({ dynamic: true }) })
      .setTimestamp();

    message.channel.send({ embeds: [embed] });
  }
};