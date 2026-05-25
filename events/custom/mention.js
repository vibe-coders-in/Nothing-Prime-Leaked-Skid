/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "mention",
  run: async (client, message) => {
    try {
      // Check if the bot is mentioned
      const embed = new client.embed()
        .setTitle(`**Hello, I'm ${client.user.username}! How can I assist you with music?**`)
        .setDescription(
          `I am Trixo to help you with music commands and more! \n\n` +
          `My prefix is \`${client.prefix}\`.`
        )
        .addFields(
          {
            name: `Need More Info?`,
            value: `You can get more details with the following commands:`,
          },
          {
            name: `<a:trick_supreme:1305538571142434846> Information:`,
            value: `**${client.emoji.point}** To get detailed information about me, use: \`${client.prefix}info\`\n` +
              `**${client.emoji.point}** For help with commands: \`${client.prefix}help\`\n` +
              `**${client.emoji.point}** To join the support server, use: [Support Server](${client.support})`
          }
        )
        .setFooter({
          text: `Made with 💕 by Surya`,
        })
        .setTimestamp()
        .setThumbnail(client.user.displayAvatarURL())
        .setColor("#00FFFF");

      // Send the embed as a reply
      await message.reply({ embeds: [embed] }).catch(err => {
        console.error('Error sending message:', err);
      });
    } catch (error) {
      console.error('Error in mention command:', error);
      await message.reply("Oops! Something went wrong while processing your request. Please try again later.");
    }
  },
};