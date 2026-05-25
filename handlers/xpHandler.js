async function addXP(client, userID, message) {
    let xp = await client.db.xp.get(userID) || 0;
    let level = await client.db.level.get(userID) || 1;

    xp += Math.floor(Math.random() * 10) + 5; // 5-15 XP  

    let xpNeeded = level * 100; // हर level के लिए XP ज़्यादा चाहिए  

    if (xp >= xpNeeded) {
        xp = 0;
        level += 1;
        message.reply(`🎉 **${message.author.username}** ने **Level ${level}** अचीव कर लिया!`);
    }

    await client.db.xp.set(userID, xp);
    await client.db.level.set(userID, level);
}

module.exports = { addXP };