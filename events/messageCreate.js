client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  let key = `${message.guild.id}-${message.author.id}`;
  let dailyKey = `daily-${message.guild.id}-${message.author.id}`;

  // अगर key मौजूद नहीं है तो उसे 0 से इनिशियलाइज़ करो
  if ((await client.db.messages.get(key)) === undefined) {
    await client.db.messages.set(key, 0);
  }
  if ((await client.db.messages.get(dailyKey)) === undefined) {
    await client.db.messages.set(dailyKey, 0);
  }

  // अब मैसेज काउंट को 1 से बढ़ा दो
  let allTime = (await client.db.messages.get(key)) || 0;
  let today = (await client.db.messages.get(dailyKey)) || 0;

  await client.db.messages.set(key, allTime + 1);
  await client.db.messages.set(dailyKey, today + 1);
});