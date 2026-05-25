const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  guildId: { type: String, required: true },
  userId: { type: String, required: true },
  allTimeMessages: { type: Number, default: 0 },
  dailyMessages: { type: Number, default: 0 }
});

module.exports = mongoose.model("MessageCount", messageSchema);