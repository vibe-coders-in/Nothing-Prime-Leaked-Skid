/** @format
 *
 * Fuego By Surya
 * Version: 2.0
 * © 2024 Indians
 */

module.exports = {
  name: "vcmuteall",
  aliases: ["muteallvc"],
  category: "voice",
  description: "Mutes all users in a voice channel.",
  usage: "",
  admin: true,
  args: false,

  execute: async (client, message) => {
    // Check if the user is in a voice channel
    const voiceChannel = message.member.voice.channel;
    if (!voiceChannel) {
      return message.reply({
        embeds: [
          new client.embed().error("You need to be in a voice channel to use this command!"),
        ],
      });
    }

    // Check if the bot has permission to mute members in the voice channel
    if (!voiceChannel.permissionsFor(client.user).has("MUTE_MEMBERS")) {
      return message.reply({
        embeds: [
          new client.embed().error("I don't have permission to mute members in this channel!"),
        ],
      });
    }

    // Get all members in the voice channel
    const members = voiceChannel.members;
    if (members.size === 0) {
      return message.reply({
        embeds: [
          new client.embed().error("There are no members in the voice channel to mute!"),
        ],
      });
    }

    // Mute all users in the voice channel
    try {
      members.forEach(async (member) => {
        await member.voice.setMute(true, "Muted by vcmuteall command");
      });

      message.reply({
        embeds: [
          new client.embed().success(`<a:tickkk:1332825342012035213> All members have been muted in **${voiceChannel.name}**.`),
        ],
      });
    } catch (error) {
      console.error(error);
      message.reply({
        embeds: [
          new client.embed().error("An error occurred while trying to mute all users."),
        ],
      });
    }
  },
};