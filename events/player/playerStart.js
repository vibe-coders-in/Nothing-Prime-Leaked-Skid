/** @format
 *
 * Trixo Is Love
 * Version: 2.0
 * © 2024 Indians
 */

const { RateLimitManager } = require("@sapphire/ratelimits");
const axios = require("axios"); // Added axios import
const adCooldownManager = new RateLimitManager(600000);

module.exports = {
  name: "playerStart",
  run: async (client, player, track) => {
    if (!track?.title) return;

    const premium = await client.db.premium.get(
      `${client.user.id}_${player.guildId}`,
    );
    const path =
      (await client.db.preset.get(`${client.user.id}_${player.guildId}`)) ||
      `embeds/embed3.js`;

    let requester = track?.requester;

    const data = await require(`@presets/${path}`)(
      {
        title:
          track?.title.replace(/[^a-zA-Z0-9\s]/g, "").substring(0, 25) ||
          "Something Good",
        author:
          track?.author.replace(/[^a-zA-Z0-9\s]/g, "").substring(0, 20) ||
          "Fuego",
        duration: track?.isStream
          ? "◉ LIVE"
          : client.formatTime(player.queue?.current?.length) || "06:09",
        thumbnail:
          track?.thumbnail ||
          client.user.displayAvatarURL().replace("webp", "png"),
        color: client.color || "#FFFFFF",
        progress: Math.floor(Math.random() * 60) + 10 || 70,
        source: track?.sourceName,
        requester: requester,
      },
      client,
      player,
    );

    await player.data.set("autoplaySystem", track);
    const ad = new client.embed()
      .desc(
        `Sponsored content [ Ends in 10s ]\n` +
          `**Want your server's AD here ? Join [Support Server](${client.support})**`,
      )
      .img("https://cdn.discordapp.com/attachments/1285249146810405009/1299970338909585438/2ec5225db04780709746f0c255123960.gif?ex=675fbcb9&is=675e6b39&hm=a2bec2c50005e13ad3ca1719ba0cc287a83d2f0ef6fff3e3c268c587888efaa6&")
      .setFooter({
        text: `Its the sponsors that help us keep our services free for the users. ㅤㅤ ㅤㅤㅤ`,
      });

    let channel = await client.channels.cache.get(player.textId);

    const adCooldownBucket = adCooldownManager.acquire(`${player.guildId}`);
    if (!adCooldownBucket.limited && !premium) {
      await channel
        ?.send({ embeds: [ad] })
        .then((m) =>
          setTimeout(async () => {
            await m.delete().catch(() => {});
          }, 30000),
        )
        .catch(() => {});
      try {
        adCooldownBucket.consume();
      } catch (e) {}
    }

    const msg = await channel
      ?.send({
        embeds: data[0],
        files: data[1],
        components: data[2],
      })
      .catch(() => {});

    if (msg) player.data.set("message", msg);

    await client.webhooks.player
      .send({
        username: client.user.username,
        avatarURL: client.user.displayAvatarURL(),
        embeds: [
          new client.embed().desc(
            `**NowPlaying** ${track?.title
              .replace(/[^a-zA-Z0-9\s]/g, "")
              .substring(0, 35)} in [ ${client.guilds.cache.get(
              player.guildId,
            )} ]`,
          ),
        ],
      })
      .catch(() => {});

    // Adding the status update using axios
    const status = `<a:nowplaying:1328423459008811038> Now playing: ${track.title}`;
    const botToken = client.token;
    try {
      await axios.put(
        `https://discord.com/api/v9/channels/${player.voiceId}/voice-status`,
        { status },
        {
          headers: {
            Authorization: `Bot ${botToken}`,
            "Content-Type": "application/json",
          },
        }
      );
    } catch (error) {
      console.error("Error updating voice status:", error);
    }
  },
};