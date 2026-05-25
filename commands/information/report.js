/** @format
 *
 * Fuego By Surya
 * Version: 2.0
 * © 2024 Indians
 */

const {
  ActionRowBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
} = require("discord.js");

module.exports = {
  name: "report",
  aliases: [],
  cooldown: "1800",
  category: "information",
  usage: "",
  description: "Shows bug report options",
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
    const logChannelId = "YOUR_LOG_CHANNEL_ID"; // Replace with your log channel ID

    const row = new ActionRowBuilder().addComponents(
      new client.button().secondary("report", "Report an issue"),
      new client.button().danger("end", "❌")
    );

    let m = await message.reply({
      embeds: [
        new client.embed().desc(`${emoji.bell} Click to show report modal`),
      ],
      components: [row],
    });

    const modal = new ModalBuilder()
      .setCustomId("report")
      .setTitle("Report an issue");

    modal.addComponents(
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("command")
          .setPlaceholder("Enter command name that's causing the issue")
          .setLabel("Command name")
          .setMaxLength(15)
          .setStyle(TextInputStyle.Short)
          .setRequired(true)
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("issue")
          .setPlaceholder("Describe the problem you are facing")
          .setLabel("Describe the issue")
          .setMaxLength(400)
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true)
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("comments")
          .setPlaceholder("Additional comments...")
          .setLabel("Additional Comments")
          .setMaxLength(200)
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(false)
      )
    );

    const filter = (interaction) => interaction.user.id === message.author.id;

    const collector = m?.createMessageComponentCollector({
      filter,
      time: 60000,
      idle: 30000,
    });

    collector?.on("collect", async (interaction) => {
      if (interaction.customId === "report") {
        await interaction.showModal(modal);

        // Listen for modal submit event
        client.once("modalSubmit", async (modalInteraction) => {
          if (modalInteraction.customId !== "report") return;

          const command = modalInteraction.fields.getTextInputValue("command");
          const issue = modalInteraction.fields.getTextInputValue("issue");
          const comments =
            modalInteraction.fields.getTextInputValue("comments") || "None";

          const logChannel = await client.channels.fetch(logChannelId);
          if (logChannel) {
            await logChannel.send({
              embeds: [
                new client.embed()
                  .setTitle("New Bug Report")
                  .addFields(
                    { name: "User", value: modalInteraction.user.tag, inline: true },
                    { name: "Command", value: command, inline: true },
                    { name: "Issue", value: issue },
                    { name: "Additional Comments", value: comments }
                  )
                  .setFooter({ text: `Reported by ${modalInteraction.user.tag}` })
                  .setTimestamp()
              ],
            });
          }

          await modalInteraction.reply({
            embeds: [
              new client.embed().desc(
                `${emoji.check} Your report has been submitted successfully!`
              ),
            ],
            ephemeral: true,
          });
        });
      }

      if (interaction.customId === "end") {
        await interaction.deferUpdate();
        collector.stop();
        await m
          .edit({
            embeds: [
              new client.embed().desc(
                `${emoji.danger} Reporting operation cancelled by user`
              ),
            ],
            components: [],
          })
          .catch(() => {});
      }
    });

    collector?.on("end", async () => {
      if (m) {
        await m
          .edit({
            embeds: [
              new client.embed()
                .desc(`${emoji.bell} Click to show report modal`)
                .setFooter({ text: "Command timed out!" }),
            ],
            components: [],
          })
          .catch(() => {});
      }
    });
  },
};