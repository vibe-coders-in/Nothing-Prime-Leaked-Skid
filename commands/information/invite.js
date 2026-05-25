/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const { ActionRowBuilder } = require("discord.js");

module.exports = {
  name: "invite",
  aliases: ["i"],
  cooldown: "",
  category: "information",
  usage: "",
  description: "Shows bot's invite link",
  args: false,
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
    await message
      .reply({
        embeds: [
          new client.embed().desc(
            `${emoji.bell} **Hey I'm Trixo How Can i help you do you want to add me okay the here is the link is given below**`,
          ),
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new client.button().link("Admin Perms", client.invite.admin),
            new client.button().link("Required Perms", client.invite.required),
          ),
        ],
      })
      .catch(() => {});
  },
};
