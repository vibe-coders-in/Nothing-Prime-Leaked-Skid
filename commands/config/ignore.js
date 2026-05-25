/** @format
 *
 * Trixo By Surya 
 * Version: 2.0
 * © 2024 nightout
 */
const gen = require("@gen/ignore.js");
module.exports = {
  name: "ignore",
  aliases: ["ign", "ig"],
  cooldown: "",
  category: "config",
  usage: "<add/del/list> <channel>",
  description: "Manage the ignored channels in your server.",
  args: false,
  vote: false,
  new: false,
  admin: false,
  owner: false,
  botPerms: [],
  userPerms: ["ADMINISTRATOR"],
  player: false,
  queue: false,
  inVoiceChannel: false,
  sameVoiceChannel: false,
  execute: async (client, message, args, emoji) => {
    // Check if the user is an admin or server owner
    if (
      !message.member.permissions.has("ADMINISTRATOR") &&
      message.author.id !== message.guild.ownerId
    ) {
      return await message.reply({
        embeds: [
          new client.embed().desc(
            `${emoji.no} **Only administrators or the server owner can use this command.**`
          ),
        ],
      });
    }

    let ignoredList =
      (await client.db.ignore.get(`${client.user.id}_${message.guild.id}`)) ||
      [];

    if (args[0]) {
      if (args[0].toLowerCase() === "list") {
        return await message.reply(
          await gen(client, message, emoji, ignoredList)
        );
      }

      let channel = message.channel;
      if (args[1]) {
        let id = args[1].match(/<#(\d+)>|(\d+)/);
        id = id ? id.find((group) => group !== undefined) : null;
        channel = message.guild.channels.cache.get(id) || null;
      }

      if (!channel && ["add", "del"].includes(args[0].toLowerCase()))
        return await message.reply({
          embeds: [
            new client.embed().desc(`${emoji.no} **Invalid channel provided.**`),
          ],
        });

      switch (args[0].toLowerCase()) {
        case "add":
          if (ignoredList.includes(channel.id))
            return await message.reply({
              embeds: [
                new client.embed().desc(
                  `${emoji.no} **<#${channel.id}> is already in the list of ignored channels.**`
                ),
              ],
            });

          ignoredList.push(channel.id);
          await client.db.ignore.set(
            `${client.user.id}_${message.guild.id}`,
            ignoredList
          );
          await message.reply({
            embeds: [
              new client.embed().desc(
                `${emoji.yes} **Added <#${channel.id}> to the list of ignored channels.**`
              ),
              await gen(client, message, emoji, ignoredList).then(
                (res) => res.embeds[0]
              ),
            ],
          });

          break;
        case "del":
          if (!ignoredList.includes(channel.id))
            return await message.reply({
              embeds: [
                new client.embed().desc(
                  `${emoji.no} **<#${channel.id}> is not in the list of ignored channels.**`
                ),
              ],
            });

          let index = ignoredList.indexOf(channel.id);
          if (index !== -1) ignoredList.splice(index, 1);
          await client.db.ignore.set(
            `${client.user.id}_${message.guild.id}`,
            ignoredList
          );
          await message.reply({
            embeds: [
              new client.embed().desc(
                `${emoji.yes} **Removed <#${channel.id}> from the list of ignored channels.**`
              ),
              await gen(client, message, emoji, ignoredList).then(
                (res) => res.embeds[0]
              ),
            ],
          });
          break;

        default:
          await message.reply({
            embeds: [
              new client.embed().desc(
                `${emoji.no} **Please provide a valid subcommand (add/del/list).**`
              ),
            ],
          });
          break;
      }
      return;
    }

    const m = await message.reply(
      await gen(client, message, emoji, ignoredList, true)
    );

    const filter = (interaction) => interaction.user.id === message.author.id;
    const collector = m?.createMessageComponentCollector({
      filter,
      time: 60000,
      idle: 60000 / 2,
    });

    collector?.on("collect", async (interaction) => {
      if (!interaction.deferred) await interaction.deferUpdate();

      for (let value of interaction.values) {
        let action = value.split("_")[0];
        let id = value.split("_")[1];

        if (action === "add") {
          ignoredList.push(id);
        } else {
          let index = ignoredList.indexOf(id);
          if (index !== -1) ignoredList.splice(index, 1);
        }
      }

      await client.db.ignore.set(
        `${client.user.id}_${message.guild.id}`,
        ignoredList
      );

      let updatedIgnoreList =
        (await client.db.ignore.get(`${client.user.id}_${message.guild.id}`)) ||
        [];

      await m.edit(await gen(client, message, emoji, updatedIgnoreList));
    });

    collector?.on("end", async () => {
      await m
        .edit({
          components: [],
        })
        .catch(() => {});
    });
  },
};