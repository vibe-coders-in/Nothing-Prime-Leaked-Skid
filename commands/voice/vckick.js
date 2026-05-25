/** @format
 *
 * Fuego By Surya
 * Version: 2.0
 * © 2024 Indians
 */

module.exports = {
  name: "vckick",
  aliases: ["kickvc"],
  category: "voice",
  description: "Kicks a specific user from a voice channel.",
  usage: "<@user>",
  admin: false,
  args: true,

  execute: async (client, message, args) => {
    // Check if the user is in a voice channel
    const voiceChannel = message.member.voice.channel;
    if (!voiceChannel) {
      return message.reply({
        embeds: [
          new client.embed().error("You need to be in a voice channel to use this command!"),
        ],
      });
    }

    // Check if the bot has permission to move members in the voice channel
    if (!voiceChannel.permissionsFor(client.user).has("MOVE_MEMBERS")) {
      return message.reply({
        embeds: [
          new client.embed().error("I don't have permission to kick members from this channel!"),
        ],
      });
    }

    // Get the mentioned user
    const target = message.mentions.members.first();
    if (!target) {
      return message.reply({
        embeds: [
          new client.embed().error("Please mention a user to kick from the voice channel!"),
        ],
      });
    }

    // Check if the target user is in the same voice channel
    if (!voiceChannel.members.has(target.id)) {
      return message.reply({
        embeds: [
          new client.embed().error("The mentioned user is not in your voice channel!"),
        ],
      });
    }

    // Kick the user from the voice channel
    try {
      await target.voice.disconnect("Kicked by vckick command");
      message.reply({
        embeds: [
          new client.embed().success(`<a:tickkk:1332825342012035213> **${target.user.tag}** has been kicked from **${voiceChannel.name}**.`),
        ],
      });
    } catch (error) {
      console.error(error);
      message.reply({
        embeds: [
          new client.embed().error("An error occurred while trying to kick the user."),
        ],
      });
    }
  },
};