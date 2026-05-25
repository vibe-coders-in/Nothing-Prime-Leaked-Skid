require("dotenv").config();
require("module-alias/register");

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
  console.error("Headers:", reason?.headers || "No headers available");
});

const launch = async () => {
  if (process.env.ANIMATE === "true") { // Ensure the value is a string
    await require("@utils/animate.js")(`
  ██╗░░░░░░█████╗░██╗░░░██╗███╗░░██╗░█████╗░██╗░░██╗███████╗██████╗░░░░░░░░░██╗░██████╗
  ██║░░░░░██╔══██╗██║░░░██║████╗░██║██╔══██╗██║░░██║██╔════╝██╔══██╗░░░░░░░░██║██╔════╝
  ██║░░░░░███████║██║░░░██║██╔██╗██║██║░░╚═╝███████║█████╗░░██████╔╝░░░░░░░░██║╚█████╗░
  ██║░░░░░██╔══██║██║░░░██║██║╚████║██║░░██╗██╔══██║██╔══╝░░██╔══██╗░░░██╗░░██║░╚═══██╗
  ███████╗██║░░██║╚██████╔╝██║░╚███║╚█████╔╝██║░░██║███████╗██║░░██║██╗╚█████╔╝██████╔╝
  ╚══════╝╚═╝░░╚═╝░╚═════╝░╚═╝░░╚══╝░╚════╝░╚═╝░░╚═╝╚══════╝╚═╝░░╚═╝╚═╝░╚════╝░╚═════╝░
  `);
  }

  // **MongoDB Connection**
  const mongoose = require("mongoose");
  mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }).then(() => {
    console.log("✅ Connected to MongoDB!");
  }).catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
  });

  // **Load Core Bot Files**
  require("@main/sharder.js");
  require("@root/clients/manager/index.js");
  // require("@utils/webServer/server.js"); // Uncomment if needed
};

launch();