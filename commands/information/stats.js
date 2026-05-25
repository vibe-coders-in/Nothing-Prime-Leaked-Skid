const { ActionRowBuilder, StringSelectMenuBuilder, PermissionsBitField } = require("discord.js");

module.exports = {
  name: "stats",
  aliases: ["st", "stat"],
  category: "information",
  description: "Shows bot's shard stats",
  args: false,
  execute: async (client, message, args) => {
    // **Check for Embed Permissions**
    if (!message.guild.members.me.permissions.has(PermissionsBitField.Flags.EmbedLinks)) {
      return message.reply(
        `❌ **I need the \`Embed Links\` permission to display statistics properly!**\n\n` +
        `**Bot Stats:**\n` +
        `**The Bot Stats Shows the bot's latency, ping, uptime, servers, etc.**\n` +
        `› **Ping:** \`${client.ws.ping}ms\`\n` +
        `› **Uptime:** \`${client.formatTime(client.uptime)}\`\n` +
        `› **Servers:** \`${client.guilds.cache.size}\`\n` +
        `› **Users:** \`${client.guilds.cache.reduce((acc, g) => acc + g.memberCount, 0)}\`\n` +
        `**🔹 Please enable \`Embed Links\` in my role permissions to see the detailed stats.**`
      );
    }

    const loadingEmbed = new client.embed()
      .desc(`› **Fetching details, please wait...**`)
      .setThumbnail(client.user.displayAvatarURL({ dynamic: true }));

    const wait = await message.reply({ embeds: [loadingEmbed] });

    try {
      // **Gather Additional Stats**
      const totalChannels = client.guilds.cache.reduce((acc, g) => acc + g.channels.cache.size, 0);
      const totalStages = client.guilds.cache.reduce((acc, g) => acc + g.channels.cache.filter(ch => ch.type === 13).size, 0);
      const cachedUsers = client.users.cache.size;
      const totalVoice = client.guilds.cache.reduce((acc, g) => acc + g.channels.cache.filter(ch => ch.type === 2).size, 0);
      const totalText = client.guilds.cache.reduce((acc, g) => acc + g.channels.cache.filter(ch => ch.type === 0).size, 0);
      const totalRoles = client.guilds.cache.reduce((acc, g) => acc + g.roles.cache.size, 0);

      // **Utility for Creating Embeds**
      const createEmbed = (title, description, footer) =>
        new client.embed()
          .title(title)
          .desc(description)
          .setThumbnail(client.user.displayAvatarURL({ dynamic: true }))
          .setFooter({ text: footer });

      // **Page 1: Bot Stats**
      const statsEmbed = createEmbed(
        `${client.user.username} Status`,
        `**The Bot Stats Shows the bot's latency, ping, uptime, servers, etc.**\n\n
        **› Ping:** \`${client.ws.ping}ms\`
        **› Uptime:** \`${client.formatTime(client.uptime)}\`
        **› Servers:** \`${client.guilds.cache.size}\`
        **› Users:** \`${client.guilds.cache.reduce((acc, g) => acc + g.memberCount, 0)}\`
        `,
        "Page: [1/4] Made By Trixo's Team"
      );

      // **Page 2: Node Stats**
      const nodeStats = [...client.manager.shoukaku.nodes.values()]
        .map(
          (node) =>
            `**The Player stats show the bot's player activity and other music-related information.**\n\n
            **__› ${node.name}__**\n` +
            `**⠀⠀⠀• Players:** \`${node.stats.players}\`\n` +
            `**⠀⠀⠀• CPU:** \`${(node.stats.cpu.systemLoad + node.stats.cpu.lavalinkLoad).toFixed(2)}/${node.stats.cpu.cores * 100} %vCPU\`\n` +
            `**⠀⠀⠀• RAM:** \`${(node.stats.memory.used / (1024 * 1024 * 1024)).toFixed(1)}/${(
              (node.stats.memory.reservable + node.stats.memory.allocated) /
              (1024 * 1024 * 1024)
            ).toFixed(1)} GiB\`\n` +
            `**⠀⠀⠀• Uptime:** \`${client.formatTime(node.stats.uptime)}\``
        )
        .join("\n\n");
      const nodeStatsEmbed = createEmbed(
        `${client.user.username} Node Status`,
        nodeStats,
        "Page: [2/4] Made By Trixo's Team"
      );

      // **Page 3: Additional Stats**
      const additionalStatsEmbed = createEmbed(
        `${client.user.username} Additional Stats`,
        `**This page shows extra details about bot-wide statistics.**\n\n
        **› Total Channels:** \`${totalChannels}\`
        **› Total Voice Channels:** \`${totalVoice}\`
        **› Total Text Channels:** \`${totalText}\`
        **› Total Stage Channels:** \`${totalStages}\`
        **› Total Cached Users:** \`${cachedUsers}\`
        **› Total Roles:** \`${totalRoles}\`
        `,
        "Page: [3/4] Made By Trixo's Team"
      );

      // **Page 4: Team Information**
      const teamInfo = `**This is the team info, showing details about the Trixo team, including owners, admins, and developers.**\n
        **› Developer**                
        › [Surya](https://discord.com/users/965487712192843816)\n
        **› Owners**        
        › [LUCIFER](https://discord.com/users/749613782782705734) 
        › [Ronny](https://discord.com/users/1206156811124604958)\n
        **› Admin**
        › [Jadugar](https://discord.com/users/1322846840680353885)
      `;
      const teamEmbed = createEmbed(
        `${client.user.username} Teams`,
        teamInfo,
        "Page: [4/4] Made By Trixo's Team"
      );

      const pages = {
        stats: statsEmbed,
        node: nodeStatsEmbed,
        additional: additionalStatsEmbed,
        teams: teamEmbed,
      };

      // **Dropdown Select Menu**
      const selectMenu = new StringSelectMenuBuilder()
        .setCustomId("stats_select")
        .setPlaceholder("Choose a category...")
        .addOptions([
          { label: "Bot Stats", value: "stats", description: "View bot statistics" },
          { label: "Node Stats", value: "node", description: "View Lavalink node statistics" },
          { label: "Additional Stats", value: "additional", description: "View extra bot statistics" },
          { label: "Teams", value: "teams", description: "View Trixo team members" },
        ]);

      const row = new ActionRowBuilder().addComponents(selectMenu);
      await wait.edit({ embeds: [pages.stats], components: [row] });

      const filter = (interaction) => interaction.isStringSelectMenu() && interaction.customId === "stats_select" && interaction.user.id === message.author.id;
      const collector = wait.createMessageComponentCollector({ filter, time: 60000, idle: 30000 });

      collector.on("collect", async (interaction) => {
        await interaction.deferUpdate();
        await wait.edit({ embeds: [pages[interaction.values[0]]], components: [row] });
      });

      collector.on("end", () => wait.edit({ components: [] }).catch(() => {}));
    } catch (error) {
      console.error(error);
      wait.edit({ embeds: [new client.embed().desc(`› **An error occurred while fetching stats.**`)], components: [] });
    }
  },
};