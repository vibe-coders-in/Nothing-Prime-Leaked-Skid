/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

const genButtons = require("@gen/playerButtons.js");
const { AttachmentBuilder } = require("discord.js");

module.exports = async (data, client, player) => {
  /*
  const title = data.title;
  const author = data.author;
  const thumbnail = data.thumbnail;
  const duration = data.duration;
  const color = data.color;
  const progress = data.progress;
  const source = data.source;
  */

  const title = data.title;
  const author = data.author;
  const duration = data.duration;
  const thumbnail = data.thumbnail;

  const embed = new client.embed()
    .addFields([
      {
        name: `**PLAYING . . .**`,
        value:
          `<a:dot:1333110267843706992> **Song:** ${title.substring(0, 30)}...\n` +
          `<a:dot:1333110267843706992> **Author:** ${author}\n` +
          `<a:dot:1333110267843706992> **Duration:** ${duration}\n` +
          `<a:dot:1333110267843706992> **Requester: **${player.queue.current.requester}`,
        inline: true,
      },
    ])
    .thumb(thumbnail)
    .img(
      "https://cdn.discordapp.com/attachments/1285249146810405009/1317558577979723927/ueWw08y.png?ex=675f1f8c&is=675dce0c&hm=75cc177b13996581939c6edee5963306f83ffea8ab5576dd70d0159241d30ce4&",
    );

  return [[embed], [], [genButtons(client, player, 5)[0]]];
};
