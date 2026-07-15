const Schedule = require("../models/scheduleModel");
const Node = require("../models/nodeModel");
const { startJob, stopJob } = require("../services/schedulerService");

// ➕ CREATE
const { isValidCron } = require("cron-validator");

const createSchedule = async (req, res) => {
  const { name, ip, command, cronTime } = req.body;

  if ((!name && !ip) || !command || !cronTime) {
    return res
      .status(400)
      .json({ error: "Node name or IP, command, and cronTime required" });
  }

  if (!isValidCron(cronTime)) {
    return res.status(400).json({ error: "Invalid cron format" });
  }

  let node;
  if (name) {
    node = await Node.findOne({ name });
  } else if (ip) {
    node = await Node.findOne({ ip });
  }
  if (!node) {
    return res.status(404).json({ error: "Node not found" });
  }

  const schedule = await Schedule.create({
    nodeId: node._id,
    command,
    cronTime,
    status: "running",
  });

  startJob(schedule);

  res.json({ message: "Created ✅", schedule });
};
// 📋 LIST
const getSchedules = async (req, res) => {
  const schedules = await Schedule.find().populate("nodeId");
  // Add node name to response for convenience
  const result = schedules.map((s) => ({
    ...s.toObject(),
    nodeName: s.nodeId?.name || "",
  }));
  res.json(result);
};

// 🗑️ DELETE
const deleteSchedule = async (req, res) => {
  const { id } = req.params;

  stopJob(id);
  await Schedule.findByIdAndDelete(id);

  res.json({ message: "Deleted ✅" });
};

// ⛔ STOP ONLY
const stopSchedule = async (req, res) => {
  const { id } = req.params;

  stopJob(id);

  await Schedule.findByIdAndUpdate(id, {
    status: "stopped",
  });

  res.json({ message: "Stopped ❌" });
};

// ✏️ UPDATE
const updateSchedule = async (req, res) => {
  const { id } = req.params;
  const { cronTime, command } = req.body;

  const updated = await Schedule.findByIdAndUpdate(
    id,
    { cronTime, command },
    { new: true },
  );

  stopJob(id);
  startJob(updated);

  res.json({ message: "Updated ✏️", updated });
};

// ▶️ START AGAIN
const startSchedule = async (req, res) => {
  const { id } = req.params;

  const schedule = await Schedule.findById(id);

  if (!schedule) {
    return res.status(404).json({ error: "Not found" });
  }

  startJob(schedule);

  await Schedule.findByIdAndUpdate(id, {
    status: "running",
  });

  res.json({ message: "Started ▶️" });
};

module.exports = {
  createSchedule,
  getSchedules,
  deleteSchedule,
  stopSchedule,
  updateSchedule,
  startSchedule,
};
