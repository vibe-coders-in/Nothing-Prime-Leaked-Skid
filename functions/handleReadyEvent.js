/** @format
 *
 * Trixo By Surya
 * Version: 2.0
 * © 2024 Indians
 */

module.exports = async (client) => {
  const { ActivityType } = require("discord.js");

  const activities = [
    { name: "??help | Trixo", type: ActivityType.Playing },
    { name: "Trixo Is Love <3", type: ActivityType.Watching },
    { name: "Made with love <3", type: ActivityType.Playing },
  ];

  let index = 0;

  // Function to update presence
  const updateActivity = () => {
    client.user.setPresence({
      status: "idle", // Set status to idle
      activities: [activities[index]],
    });

    // Move to the next activity or loop back to the start
    index = (index + 1) % activities.length;
  };

  // Initial activity setup
  updateActivity();

  // Rotate activities every 10 seconds
  setInterval(updateActivity, 10000);

  // Fetch guild and member counts
  let mcount = 0;
  let gcount = client.guilds.cache.size;
  client.guilds.cache.forEach((g) => {
    mcount += g.memberCount;
  });

  // Load events and commands
  let eventsSize = {};
  let commandsSize = { slash: {} };
  [
    eventsSize.client,
    eventsSize.node,
    eventsSize.player,
    eventsSize.custom,
    commandsSize.message,
  ] = await Promise.all([
    require("@loaders/clientEvents.js")(client),
    require("@loaders/nodeEvents")(client),
    require("@loaders/playerEvents")(client),
    require("@loaders/customEvents.js")(client),
    require("@loaders/commands.js")(client),
  ]);

  // Invite links
  client.invite = {
    required: `https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&permissions=37080065&scope=bot`,
    admin: `https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&permissions=8&scope=bot`,
  };

  // End embed
  client.endEmbed = new client.embed()
    .desc(
      `**Enjoying Music with me?**\n` +
        `**If yes, consider [Vote me](https://bit.ly/Trixo-vote)\n` +
        `When You Vote me you get priority in the support server and faster support.\n` +
        `Do you have a Boost? Want no-prefix commands?\n` +
        `Then join my support server and use ??support to join!**`
    )
    .thumb(client.user.displayAvatarURL())
    .setAuthor({
      iconURL: client.user.displayAvatarURL(),
      name: client.user.username,
    })
    .setFooter({ text: "Made By Trixo Team" });

  // Log bot readiness
  client.log(
    `Loaded ` +
      `Client: ${eventsSize.client} ` +
      `Node: ${eventsSize.node} ` +
      `Player: ${eventsSize.player} ` +
      `Custom: ${eventsSize.custom} `,
    "event"
  );
  client.log(`Loaded Message: ${commandsSize.message}`, "cmd");
  client.log(`Ready for ${gcount} Servers | ${mcount} Users`, "ready");

  // Owner's ID (replace with your actual Discord user ID)
  const ownerID = ""; // Change this if needed.

  // Event listener for new messages
  client.on("messageCreate", async (message) => {
    // Check if the message mentions the bot owner
    if (message.mentions.has(ownerID)) {
      try {
        // React with emojis
        await message.react("<:emoji_1720789120667:1261305733471932489>");
        await message.react("<:T_:1319761383579058207>");
      } catch (error) {
        console.error("Error reacting to the message:", error);
      }
    }
  });
};