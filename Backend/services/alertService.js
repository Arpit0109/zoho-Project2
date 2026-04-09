const Node = require("../models/nodeModel");
const {
  getCPUUsage,
  getRAMUsage,
  getNodeStatus,
} = require("./prometheusService");

const checkAlerts = async () => {
  const alerts = [];

  try {
    const nodes = await Node.find();

    const [cpuData, ramData, statusData] = await Promise.all([
      getCPUUsage(),
      getRAMUsage(),
      getNodeStatus(),
    ]);

    for (let node of nodes) {
      const instance = `${node.ip}:9100`;

      const cpuNode = cpuData.find(
        (item) => item.metric.instance === instance
      );

      const ramNode = ramData.find(
        (item) => item.metric.instance === instance
      );

      const statusNode = statusData.find(
        (item) => item.metric.instance === instance
      );

      // ✅ USE PROMETHEUS STATUS
      const isOnline =
        statusNode && statusNode.value?.[1] === "1";

      const cpu = cpuNode
        ? parseFloat(cpuNode.value[1])
        : 0;

      const ram = ramNode
        ? parseFloat(ramNode.value[1])
        : 0;

      // ❌ OFFLINE ALERT
      if (!isOnline) {
        alerts.push({
          type: "offline",
          message: `Node ${node.ip} is OFFLINE`,
        });
        continue; // skip cpu/ram
      }

      // ⚡ CPU ALERT
      if (cpu > 80) {
        alerts.push({
          type: "cpu",
          message: `High CPU on ${node.ip}: ${cpu.toFixed(2)}%`,
        });
      }

      // 🧠 RAM ALERT
      if (ram > 80) {
        alerts.push({
          type: "ram",
          message: `High RAM on ${node.ip}: ${ram.toFixed(2)}%`,
        });
      }
    }

    return alerts;
  } catch (error) {
    console.error("ALERT ERROR:", error.message);
    return [];
  }
};

module.exports = { checkAlerts };