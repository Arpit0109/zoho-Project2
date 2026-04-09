const cron = require("node-cron");
const Schedule = require("../models/scheduleModel");
const Node = require("../models/nodeModel");
const Command = require("../models/commandModel");
const { runSSHCommand } = require("./sshService");

const activeJobs = {};

// ▶️ START JOB
const { isValidCron } = require("cron-validator"); // install this

const startJob = (job) => {

  if (!job || !job.cronTime) {
    console.log("❌ Invalid job data");
    return;
  }

  if (!isValidCron(job.cronTime)) {
    console.log("❌ Invalid cron format:", job.cronTime);
    return;
  }

  if (activeJobs[job._id]) return;

  try {
    const task = cron.schedule(job.cronTime, async () => {
      console.log(`⏰ Running: ${job.command}`);

      try {
        const node = await Node.findById(job.nodeId);

        // 🔥 FIX: node null check
        if (!node) {
          console.log("❌ Node not found");
          return;
        }

        const output = await runSSHCommand(
          node.ip,
          node.username,
          node.password,
          job.command
        );

        await Command.create({
          nodeId: node._id,
          ip: node.ip,
          command: job.command,
          output,
          status: "success",
        });

        console.log(`✅ Done for ${node.ip}`);

      } catch (error) {
        console.log("❌ JOB ERROR:", error.message);
      }
    });

    activeJobs[job._id] = task;

  } catch (err) {
    console.log("❌ CRON CREATE ERROR:", err.message);
  }
};

// ⛔ STOP JOB
const stopJob = (id) => {
  if (activeJobs[id]) {
    activeJobs[id].stop();
    delete activeJobs[id];
  }
};

// ▶️ START ALL (on server start)
const startAllSchedules = async () => {
  const schedules = await Schedule.find({ status: "running" });

  schedules.forEach(startJob);
};

module.exports = {
  startJob,
  stopJob,
  startAllSchedules,
};