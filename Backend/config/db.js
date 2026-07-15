// config/db.js

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || "mongodb://mongo:27017/fleet-manager";
    // const uri =
    // process.env.MONGO_URI || "mongodb://127.0.0.1:27017/fleet-manager";

    await mongoose.connect(uri);

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
