const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');

module.exports = {
    name: "shuffle",  // यहाँ पर अपनी कमांड का नाम रखें
    description: "Command requiring premium",
    execute: async (client, interaction) => {
        // Premium चेक (मान लीजिए कि `client.premiumServer` में प्रीमियम सर्वर स्टोर हैं)
        const isPremium = client.premiumServers?.has(interaction.guild.id);

        if (!isPremium) {
            // अगर प्रीमियम नहीं है, तो एंबेड दिखाएं और लिंक बटन भेजें
            const embed = new EmbedBuilder()
                .setColor("000000")
                .setTitle("Premium Required!")
                .setDescription("You need **TRIXO Premium** to access this feature. Please subscribe to **TRIXO Premium** to use this command.\n\nTo get premium, click on the following link and join the premium plan.")
                .addFields(
                    { name: "Why Premium?", value: "Premium users get access to exclusive commands and features that regular users cannot use." },
                    { name: "Get Premium:", value: "[Click here to get TRIXO Premium!](https://dsc.gg/trixohq/)" }
                )
                .setTimestamp();

            const row = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setLabel("Support Server")
                    .setStyle(ButtonStyle.Link)
                    .setURL("https://discord.gg/YOUR-SUPPORT-SERVER"),
                new ButtonBuilder()
                    .setLabel("Vote for TRIXO")
                    .setStyle(ButtonStyle.Link)
                    .setURL("https://bit.ly/Trixo-vote")
            );

            return interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
        }

        // अगर प्रीमियम है तो आगे की प्रक्रिया जारी रखें
        interaction.reply({ content: "✅ You have access to this premium feature!", ephemeral: true });
    }
};