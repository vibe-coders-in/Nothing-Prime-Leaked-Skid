/** @format
 *
 * Trixo By Surya 
 * Version: 2.0
 * © 2024 
 */

module.exports = {
  name: "about",
  aliases: ["info"],
  cooldown: "5", // Adds a cooldown to prevent spam.
  category: "information",
  usage: "",
  description: "Displays information about the bot.",
  args: false,
  vote: true,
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
    // Build the embed
    const aboutEmbed = new client.embed()
      .setColor("00FFFF") // Blue color
      .setTitle(`About ${client.user.username}`)
      .setThumbnail(client.user.displayAvatarURL())
      .setDescription(
        `Hello! I'm **${client.user.username}**, a versatile Discord bot designed to enhance your server experience.\n\n` +
        `Here are some details about me:`
      )
      .addFields(
        { name: "<:dev:1318132737399459882> **Developer**", value: "**Surya**", inline: true },
        { name: "<:version:1333109832647049268> **Version**", value: "2.0", inline: true },
        { name: "<a:features:1333109124996661299> **Features**", value: "Music, Moderation, Fun, Information, and much more!", inline: false },
        {
          name: "<:link:1333109353548615774> **Useful Links**",
          value:
            `[Support Server]() | ` +
            `[Invite Me](https://discord.com/oauth2/authorize?id=${client.user.id}&permissions=8&scope=bot) | ` +
            `[Vote](https://bit.ly/Trixo-vote)`,
          inline: false
        }
      )
      .setFooter({
        text: `Made By Trixo's Team`,
        iconURL: client.user.displayAvatarURL(),
      })
      .setTimestamp();

    // Send the embed
    await message.reply({ embeds: [aboutEmbed] }).catch(() => {});
  },
};