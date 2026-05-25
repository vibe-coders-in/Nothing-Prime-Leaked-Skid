/** @format
 *
 * Trixo By Surya 
 * Version: 2.0
 * © 2024 Indians
 */

module.exports = {
  name: "userbanner",
  aliases: ["ubanner", "banner"],
  cooldown: "5", // Adds a cooldown to prevent spam.
  category: "utility",
  usage: "<@user/id>",
  description: "Displays the banner of a specified user or the command author.",
  args: true,
  vote: false,
  new: false,
  admin: false,
  owner: false,
  botPerms: [],
  userPerms: [],
  player: false,
  queue: false,
  inVoiceChannel: false,
  sameVoiceChannel: false,
  execute: async (client, message, args, emoji) => {
    const target = 
      message.mentions.users.first() || 
      client.users.cache.get(args[0]) || 
      message.author;

    try {
      // Fetch user to ensure banner data is available
      const user = await client.users.fetch(target.id, { force: true });
      const bannerURL = user.bannerURL({ dynamic: true, size: 1024 });

      if (!bannerURL) {
        return message.reply(`**${user.username}** does not have a banner set.`);
      }

      // Create the embed
      const bannerEmbed = new client.embed()
        .setColor("#00DAFF") // Orange color
        .setTitle(`${user.username}'s Banner`)
        .setImage(bannerURL)
        .setFooter({
          text: `Requested by ${message.author.tag}`,
          iconURL: message.author.displayAvatarURL(),
        })
        .setTimestamp();

      // Send the embed
      return message.reply({ embeds: [bannerEmbed] }).catch(() => null);
    } catch (error) {
      console.error("Error fetching user banner:", error);
      return message.reply(`Unable to fetch the user's banner.`);
    }
  },
};