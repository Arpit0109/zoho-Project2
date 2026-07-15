const Node = require("../models/nodeModel");
const Command = require("../models/commandModel");
const commandQueue = require("../queues/commandQueue");

// ❌ REMOVE SSH + CACHE COMPLETELY

// ================= ADD NODE =================
const addNode = async (req, res) => {
  const { name, ip, username, password, group } = req.body;

  if (!name || !ip || !username || !password) {
    return res.status(400).json({ error: "All fields required" });
  }

  try {
    // Check for unique name
    const existing = await Node.findOne({ name });
    if (existing) {
      return res.status(400).json({ error: "Node name must be unique" });
    }

    const newNode = await Node.create({
      name,
      ip,
      username,
      password,
      group: group || "default",
    });

    res.json({
      message: "Node saved ✅",
      node: newNode,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= PROMETHEUS =================
const {
  getCPUUsage,
  getRAMUsage,
  getNodeStatus,
} = require("../services/prometheusService");

// 🔥 ONLY THIS FUNCTION FOR NODES
const getMetrics = async (req, res) => {
  try {
    const nodes = await Node.find();

    const [cpuData, ramData, statusData] = await Promise.all([
      getCPUUsage(),
      getRAMUsage(),
      getNodeStatus(),
    ]);

    const result = nodes.map((node) => {
      const instance = `${node.ip}:9100`;

      const cpuNode = cpuData.find((item) => item.metric.instance === instance);

      const ramNode = ramData.find((item) => item.metric.instance === instance);

      const statusNode = statusData.find(
        (item) => item.metric.instance === instance,
      );

      // ✅ STATUS (MAIN LOGIC)
      let status = "offline";
      if (statusNode && statusNode.value?.[1] === "1") {
        status = "online";
      }

      // ❌ IF OFFLINE → NO METRICS
      if (status === "offline") {
        return {
          _id: node._id,
          name: node.name,
          ip: node.ip,
          group: node.group,
          status,
          cpu: "N/A",
          ram: "N/A",
        };
      }

      const cpu = cpuNode ? parseFloat(cpuNode.value[1]).toFixed(2) : "0";

      const ram = ramNode ? parseFloat(ramNode.value[1]).toFixed(2) : "0";

      return {
        _id: node._id,
        name: node.name,
        ip: node.ip,
        group: node.group,
        status,
        cpu: `${cpu}%`,
        ram: `${ram}%`,
      };
    });

    res.json(result);
  } catch (error) {
    console.error("METRICS ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// ================= COMMAND =================
const runCommand = async (req, res) => {
  const { nodeId, command } = req.body;

  try {
    console.log("[run-command] request received", { nodeId, command });
    const node = await Node.findById(nodeId);

    if (!node) {
      console.log("[run-command] node not found", nodeId);
      return res.status(404).json({ error: "Node not found" });
    }

    console.log("[run-command] queuing job", {
      nodeId: node._id,
      ip: node.ip,
      command,
    });
    const job = await commandQueue.add({
      node,
      command,
    });

    console.log("[run-command] queued", { jobId: job.id });
    res.json({
      message: "Command queued 🚀",
      jobId: job.id,
    });
  } catch (error) {
    console.error("[run-command] failed", error);
    res.status(500).json({ error: error.message });
  }
};

// ================= GROUP COMMAND =================

const getNodesByGroup = async (req, res) => {
  try {
    const { group } = req.params;

    const nodes = await Node.find({ group });

    const [cpuData, ramData, statusData] = await Promise.all([
      getCPUUsage(),
      getRAMUsage(),
      getNodeStatus(),
    ]);

    const result = nodes.map((node) => {
      const instance = `${node.ip}:9100`;

      const cpuNode = cpuData.find((i) => i.metric.instance === instance);

      const ramNode = ramData.find((i) => i.metric.instance === instance);

      const statusNode = statusData.find((i) => i.metric.instance === instance);

      const isOnline = statusNode && statusNode.value?.[1] === "1";

      if (!isOnline) {
        return {
          _id: node._id,
          ip: node.ip,
          group: node.group,
          status: "offline",
          cpu: "N/A",
          ram: "N/A",
        };
      }

      const cpu = cpuNode ? parseFloat(cpuNode.value[1]).toFixed(2) : "0";

      const ram = ramNode ? parseFloat(ramNode.value[1]).toFixed(2) : "0";

      return {
        _id: node._id,
        ip: node.ip,
        group: node.group,
        status: "online",
        cpu: `${cpu}%`,
        ram: `${ram}%`,
      };
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const runCommandByGroup = async (req, res) => {
  const { group, command } = req.body;

  if (!group || !command) {
    return res.status(400).json({
      error: "group and command required",
    });
  }

  try {
    const nodes = await Node.find({ group });

    if (nodes.length === 0) {
      return res.status(404).json({
        error: "No nodes found in this group",
      });
    }

    const jobs = await Promise.all(
      nodes.map((node) =>
        commandQueue.add({
          node,
          command,
        }),
      ),
    );

    res.json({
      message: "Group command queued 🚀",
      group,
      total: nodes.length,
      jobIds: jobs.map((j) => j.id),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= HISTORY =================
const getCommandHistory = async (req, res) => {
  try {
    const history = await Command.find()
      .populate("nodeId", "name ip")
      .sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= ALERTS =================
const { checkAlerts } = require("../services/alertService");

const getAlerts = async (req, res) => {
  try {
    const alerts = await checkAlerts();
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= DELETE =================
const deleteNode = async (req, res) => {
  const { id } = req.params;

  try {
    await Node.findByIdAndDelete(id);
    res.json({ message: "Node deleted ✅" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= RESTART =================
const restartNode = async (req, res) => {
  const { id } = req.params;

  try {
    const node = await Node.findById(id);

    const job = await commandQueue.add({
      node,
      command: "sudo reboot",
    });

    res.json({ message: "Restart queued 🔄", jobId: job.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🧹 CLEAR ALL HISTORY
const clearHistory = async (req, res) => {
  try {
    await Command.deleteMany({});
    res.json({ message: "History cleared ✅" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  addNode,
  getMetrics, // 🔥 ONLY USE THIS
  runCommand,
  runCommandByGroup,
  getCommandHistory,
  getAlerts,
  deleteNode,
  restartNode,
  getNodesByGroup,
  runCommandByGroup,
  clearHistory,
};
