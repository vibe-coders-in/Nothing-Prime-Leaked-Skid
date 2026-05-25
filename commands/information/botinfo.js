const { ActionRowBuilder } = require("discord.js");

module.exports = {
  name: "botinfo",
  aliases: ["bi", "info"],
  category: "information",
  description: "Shows detailed bot information with music stats",
  args: false,
  execute: async (client, message, args, emoji) => {
    const loadingEmbed = new client.embed().desc(
      `**Fetching bot information, please wait...**`
    );
    const wait = await message.reply({ embeds: [loadingEmbed] });

    try {
      // Fetch music bot stats
      const uptime = client.formatTime(client.uptime);
      const memoryUsage = client.formatBytes(process.memoryUsage().heapUsed);
      const totalGuilds = client.guilds.cache.size;
      const totalUsers = client.guilds.cache.reduce(
        (acc, guild) => acc + guild.memberCount,
        0
      );
      const totalPlayers = [...client.manager.players.values()].length;
      const activePlayers = [...client.manager.players.values()].filter((p) => p.playing)
        .length;
      const ping = client.ws.ping;

      // Create embed utility function
      const createEmbed = (title, description, footer) =>
        new client.embed().title(title).desc(description).setFooter({ text: footer });

      // Page 1: General Information
      const botInfo = `
        **General Information**
        **     <a:dot:1333110267843706992>⠀Name:** \`${client.user.username}\`
        **⠀⠀   <a:dot:1333110267843706992> ID:** \`${client.user.id}\`
        **⠀⠀⠀  <a:dot:1333110267843706992> Prefix:** \`${client.prefix}\`
        **⠀⠀⠀  <a:dot:1333110267843706992> Ping:** \`${ping} ms\`
        **⠀⠀⠀  <a:dot:1333110267843706992> Uptime:** \`${uptime}\`

        ** Usage Stats**
        **⠀⠀⠀  <a:dot:1333110267843706992> Servers:** \`${totalGuilds}\`
        **⠀⠀⠀  <a:dot:1333110267843706992> Users:** \`${totalUsers}\`
        **⠀⠀⠀   <a:dot:1333110267843706992>  RAM Usage:** \`${memoryUsage}\`
      `;
      const infoEmbed = createEmbed(
        `${client.user.username} Information`,
        botInfo,
        "Page: [1/3] Made By Trixo's Team"
      );

      // Page 2: Music Stats
      const musicStats = `
        **Music Stats**
        **⠀⠀⠀<a:dot:1333110267843706992> Active Players:** \`${activePlayers}/${totalPlayers}\`
        **⠀⠀⠀<a:dot:1333110267843706992> Playing in Servers:** \`${totalPlayers}\`
      `;

      const nodeStats = [...client.manager.shoukaku.nodes.values()]
        .map(
          (node) =>
            `**Node: \`${node.name}\`**
            **⠀⠀⠀ <a:dot:1333110267843706992> Players:** \`${node.stats.players}\`
            **⠀⠀⠀ <a:dot:1333110267843706992> CPU:** \`${(node.stats.cpu.systemLoad + node.stats.cpu.lavalinkLoad).toFixed(2)}/${node.stats.cpu.cores * 100} %vCPU\`
            **⠀⠀⠀ <a:dot:1333110267843706992> RAM:** \`${(node.stats.memory.used / (1024 * 1024)).toFixed(2)} MiB\`
            **⠀⠀⠀ <a:dot:1333110267843706992> Uptime:** \`${client.formatTime(node.stats.uptime)}\``
        )
        .join("\n\n");
      const musicEmbed = createEmbed(
        `${client.user.username} Music Stats`,
        `${musicStats}\n\n${nodeStats}`,
        "Page: [2/3] Made By Trixo's Team"
      );

      // Page 3: Developer Information
      const developerInfo = `
        **Developer**
        **⠀⠀⠀ <a:dot:1333110267843706992> Name:** Surya
        **⠀⠀⠀ <a:dot:1333110267843706992> Discord:** [Click Here](https://discord.com/users/965487712192843816)

        **Team**
        **⠀⠀⠀ <a:dot:1333110267843706992> Owners:**
        **⠀⠀⠀⠀⠀<a:dot:1333110267843706992> [Surya](https://discord.com/users/965487712192843816)**
        **⠀⠀⠀⠀⠀<a:dot:1333110267843706992> [LUCIFER](https://discord.com/users/749613782782705734)**
      `;
      const devEmbed = createEmbed(
        `${client.user.username} Developer Info`,
        developerInfo,
        "Page: [3/3] Made By Trixo's Team"
      );

      const pages = [infoEmbed, musicEmbed, devEmbed];

      // Buttons and Pagination
      const buttons = [
        new client.button().secondary("info", "Information"),
        new client.button().secondary("music", "Players"),
        new client.button().secondary("developer", "Team View"),
        new client.button().danger("stop", "✖"),
      ];
      const row = new ActionRowBuilder().addComponents(buttons);

      let currentPage = 0;
      const updatePage = async (page) =>
        await wait.edit({ embeds: [pages[page]], components: [row] }).catch(() => {});

      await updatePage(currentPage);

      const filter = (interaction) => interaction.user.id === message.author.id;
      const collector = wait.createMessageComponentCollector({
        filter,
        time: 60000,
        idle: 30000,
      });

      collector.on("collect", async (interaction) => {
        if (!interaction.deferred) await interaction.deferUpdate();
        switch (interaction.customId) {
          case "info":
            currentPage = 0;
            break;
          case "music":
            currentPage = 1;
            break;
          case "developer":
            currentPage = 2;
            break;
          case "stop":
            collector.stop();
            return;
        }
        await updatePage(currentPage);
      });

      collector.on("end", () => {
        wait.edit({ components: [] }).catch(() => {});
      });
    } catch (error) {
      console.error(error);
      wait.edit({
        embeds: [
          new client.embed().desc(
            `${emoji.no} **An error occurred while fetching bot information. Please try again later!**`
          ),
        ],
        components: [],
      });
    }
  },
};