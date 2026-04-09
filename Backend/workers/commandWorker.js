const commandQueue = require("../queues/commandQueue");
const Command = require("../models/commandModel");
const { runSSHCommand } = require("../services/sshService");

commandQueue.process(async (job) => {
  const { node, command } = job.data;

  console.log("🔥 Job received:", node.ip);

  try {
    console.log("👉 Running SSH...");

    const output = await runSSHCommand(
      node.ip,
      node.username,
      node.password,
      command
    );

    console.log("✅ SSH Output:", output);

    await Command.create({
      nodeId: node._id,
      ip: node.ip,
      command,
      output,
      status: "success",
    });

    console.log(`✅ Job done for ${node.ip}`);

  } catch (error) {
    console.log("❌ ERROR:", error.message);

    await Command.create({
      nodeId: node._id,
      ip: node.ip,
      command,
      output: error.message,
      status: "failed",
    });
  }
});