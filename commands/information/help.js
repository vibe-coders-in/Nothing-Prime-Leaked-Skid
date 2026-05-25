const { prefix } = require("../../config.js");
const { EmbedBuilder, ActionRowBuilder, ButtonStyle, ButtonBuilder, StringSelectMenuBuilder } = require("discord.js");

module.exports = {
    name: "help",
    category: "Information",
    aliases: ["h"],
    description: "Provides help with commands or details about a specific command.",
    args: false,
    usage: "",
    userPerms: [],
    owner: false,
    execute: async (message, args, client, prefix) => {
        if (args.length) {
            const commandName = args[0].toLowerCase();
            const command = client.commands.get(commandName) || client.commands.find(cmd => cmd.aliases && cmd.aliases.includes(commandName));
            
            if (!command) {
                return message.reply("**This command doesn't exist!**");
            }
            
            // Create detailed embed for the command
            let commandEmbed = new EmbedBuilder()
                .setColor(client.embedColor)
                .setTitle(`Command: ${prefix}${command.name}`)
                .addFields(
                    { name: 'Description', value: command.description || "No description available." },
                    { name: 'Usage', value: `${prefix}${command.name} ${command.usage}` },
                    { name: 'Aliases', value: command.aliases?.join(", ") || "No aliases." },
                    { name: 'Category', value: command.category || "No category." }
                )
                .setFooter({ text: 'Developed by Ayush', iconURL: client.user.displayAvatarURL({ dynamic: true }) });
            
            return message.reply({ embeds: [commandEmbed] });
        }
const embed = new EmbedBuilder()
    .setColor("#b0c4de") // Soft pastel blue for an aesthetic vibe
    .setAuthor({
        name: "Namaste! Welcome to Cold music's Help Desk",
        iconURL: 'https://media.discordapp.net/attachments/1271036162705985628/1313764298765373502/a_681dc7c84c70754f4ac9d005e51ea006.webp?ex=675151d9&is=67500059&hm=83c713ed448e8436901512e016d73d34b1ec5b1ea9e89744c2a659d9ef42f7f6&=&format=webp&width=583&height=583'
    })
    .setDescription(`**Greetings <@${message.author.id}>,**\n\nWelcome to your one-stop guide for all commands. Let's explore together! 🌸`)
    .addFields([
        {
            name: 'Need Help?',
            value: `Type \`${prefix}help <command>\` to get detailed insights into any command.`,
            inline: false
        },
        {
            name: 'Categories Available:',
            value: `Music <:music:1272514275298119813>\n Filters <:filters:1272514512712503359>\n Playlist <:icon_playlist:1272514644619034675>\n Settings <:Config:1272514896214622268>\n Information <:info:1272515586064121917>`,
            inline: false
        }
    ])
    .setFooter({
        text: "Developed by Ayush",
        iconURL: client.user.displayAvatarURL({ dynamic: true })
    });

        // Button rows
        const buttonRow1 = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId('music').setLabel('Music'),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId('filters').setLabel('Filters'),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId('playlist').setLabel('Playlist'),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId('info').setLabel('Information'),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId('utility').setLabel('Utility')
        );
        
        const buttonRow2 = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId('delete').setLabel('Delete'),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId('home').setLabel('Home'),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId('all').setLabel('All Commands')
        );

        // Select menu for categories
        const selectMenu = new StringSelectMenuBuilder()
            .setCustomId("help_pop")
            .setPlaceholder('Select a category')
            .addOptions([
                { label: 'Music', value: 'music1' },
                { label: 'Filters', value: 'filters1' },
                { label: 'Playlist', value: 'playlist1' },
                { label: 'Information', value: 'info1' },
                { label: 'Utility', value: 'utility1' },
                { label: 'Settings', value: 'config1' },
                { label: 'Home', value: 'embed' }
            ]);

        const selectMenuRow = new ActionRowBuilder().addComponents(selectMenu);

        // Commands categorized for different embeds
        let _commands = {
            Music: client.commands.filter(x => x.category === "Music").map(x => `\`${x.name}\``).join(", "),
            Filters: client.commands.filter(x => x.category === "Filters").map(x => `\`${x.name}\``).join(", "),
            Playlist: client.commands.filter(x => x.category === "Playlist").map(x => `\`${x.name}\``).join(", "),
            Information: client.commands.filter(x => x.category === "Information").map(x => `\`${x.name}\``).join(", "),
            Utility: client.commands.filter(x => x.category === "utility").map(x => `\`${x.name}\``).join(", "),
            Settings: client.commands.filter(x => x.category === "Config").map(x => `\`${x.name}\``).join(", ")
        };

        // Detailed embeds for each command category
        const embed1 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands.Music).setAuthor({ name: `Music Commands`, iconURL: client.user.displayAvatarURL() }).setFooter({ text: `Developed by Ayush`, iconURL: client.user.displayAvatarURL({ dynamic: true }) });
        const embed2 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands.Filters).setAuthor({ name: `Filters Commands`, iconURL: client.user.displayAvatarURL() }).setFooter({ text: `Developed by Ayush`, iconURL: client.user.displayAvatarURL({ dynamic: true }) });
        const embed3 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands.Playlist).setAuthor({ name: `Playlist Commands`, iconURL: client.user.displayAvatarURL() }).setFooter({ text: `Developed by Ayush`, iconURL: client.user.displayAvatarURL({ dynamic: true }) });
        const embed4 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands.Information).setAuthor({ name: `Information Commands`, iconURL: client.user.displayAvatarURL() }).setFooter({ text: `Developed by Ayush`, iconURL: client.user.displayAvatarURL({ dynamic: true }) });
        const embed5 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands.Utility).setAuthor({ name: `Utility Commands`, iconURL: client.user.displayAvatarURL() }).setFooter({ text: `Developed by Ayush`, iconURL: client.user.displayAvatarURL({ dynamic: true }) });
        const embed6 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands.Settings).setAuthor({ name: `Settings Commands`, iconURL: client.user.displayAvatarURL() }).setFooter({ text: `Developed by Ayush`, iconURL: client.user.displayAvatarURL({ dynamic: true }) });
        const embed7 = new EmbedBuilder().setColor(client.embedColor).setAuthor({ name: `Cold music's Help Desk`, iconURL: client.user.displayAvatarURL() }).setDescription(`Type ${prefix}help <command> to get help with a specific command`).addFields([
            { name: '__Music Commands__', value: _commands.Music, inline: false },
            { name: '__Filters Commands__', value: _commands.Filters, inline: false },
            { name: '__Playlist Commands__', value: _commands.Playlist, inline: false },
            { name: '__Information Commands__', value: _commands.Information, inline: false },
            { name: '__Utility Commands__', value: _commands.Utility, inline: false },
            { name: '__Settings Commands__', value: _commands.Settings, inline: false }
        ]).setFooter({ text: `Developed by Ayush`, iconURL: client.user.displayAvatarURL({ dynamic: true }) });

        // Send initial help message
        const msg = await message.reply({ embeds: [embed], components: [selectMenuRow, buttonRow2] });

        // Create a message component collector
        const collector = msg.createMessageComponentCollector({
            filter: (i) => i.user.id === message.author.id,
            time: 1000000 // Duration of the collector
        });

        collector.on('collect', async (interaction) => {
            if (interaction.isStringSelectMenu()) {
                const value = interaction.values[0];
                if (value === 'music1') return interaction.update({ embeds: [embed1], components: [selectMenuRow, buttonRow2] });
                if (value === 'filters1') return interaction.update({ embeds: [embed2], components: [selectMenuRow, buttonRow2] });
                if (value === 'playlist1') return interaction.update({ embeds: [embed3], components: [selectMenuRow, buttonRow2] });
                if (value === 'info1') return interaction.update({ embeds: [embed4], components: [selectMenuRow, buttonRow2] });
           if (value === 'utility1') return interaction.update({ embeds: [embed5], components: [selectMenuRow, buttonRow2] });
                if (value === 'config1') return interaction.update({ embeds: [embed6], components: [selectMenuRow, buttonRow2] });
                if (value === 'embed') return interaction.update({ embeds: [embed], components: [selectMenuRow, buttonRow2] });
            }

            if (interaction.isButton()) {
                if (interaction.customId === 'music') {
                    return interaction.update({ embeds: [embed1], components: [selectMenuRow, buttonRow2] });
                }
                if (interaction.customId === 'filters') {
                    return interaction.update({ embeds: [embed2], components: [selectMenuRow, buttonRow2] });
                }
                if (interaction.customId === 'playlist') {
                    return interaction.update({ embeds: [embed3], components: [selectMenuRow, buttonRow2] });
                }
                if (interaction.customId === 'info') {
                    return interaction.update({ embeds: [embed4], components: [selectMenuRow, buttonRow2] });
                }
                if (interaction.customId === 'utility') {
                    return interaction.update({ embeds: [embed5], components: [selectMenuRow, buttonRow2] });
                }
                if (interaction.customId === 'delete') {
                    return interaction.message.delete();
                }
                if (interaction.customId === 'home') {
                    return interaction.update({ embeds: [embed], components: [selectMenuRow, buttonRow2] });
                }
                if (interaction.customId === 'all') {
                    return interaction.update({ embeds: [embed7], components: [selectMenuRow, buttonRow2] });
                }
            }
        });

        collector.on('end', (collected, reason) => {
            if (reason === 'time') {
                msg.edit({ content: `Timeout! use "-help" again`, components: [] }); // Remove components when the collector times out
            }
        });
    }
};