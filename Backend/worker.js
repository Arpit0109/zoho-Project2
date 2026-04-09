const mongoose = require("mongoose");

// 🔥 CONNECT DB HERE
const uri =
      process.env.MONGO_URI ||
      "mongodb://127.0.0.1:27017/fleet-manager";

mongoose.connect(uri)
  .then(() => console.log("✅ MongoDB connected (Worker)"))
  .catch(err => console.log("❌ DB Error:", err));

// start worker
require("./workers/commandWorker");

console.log("🚀 Worker running...");