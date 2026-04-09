// services/cronService.js

const cron = require("node-cron");
const Node = require("../models/nodeModel");
const { checkNodeStatus } = require("./sshService");
const { checkAlerts } = require("./alertService");

const startCronJob = () => {
  // run every 10 seconds
 // inside cron.schedule

cron.schedule("*/10 * * * * *", async () => {
  console.log("⏳ Running status check...");

  try {
    const nodes = await Node.find();

    for (let node of nodes) {
      const status = await checkNodeStatus(
        node.ip,
        node.username,
        node.password
      );

      node.status = status;
      await node.save();
    }

    console.log("✅ Status updated");

    // 🔥 ADD THIS PART
    const alerts = await checkAlerts();

    if (alerts.length > 0) {
      console.log("🚨 ALERTS:");
      alerts.forEach(alert => console.log(alert));
    }

  } catch (error) {
    console.error("CRON ERROR:", error.message);
  }
});
};

module.exports = startCronJob;