const axios = require("axios");

const PROMETHEUS_URL = "http://192.168.56.101:9090";

// 🔥 Generic Query
const queryPrometheus = async (query) => {
  const res = await axios.get(`${PROMETHEUS_URL}/api/v1/query`, {
    params: { query },
  });

  return res.data.data.result;
};

// CPU
const getCPUUsage = async () => {
  const query =
    '100 - (avg by(instance)(rate(node_cpu_seconds_total{mode="idle"}[1m])) * 100)';
  return await queryPrometheus(query);
};

// RAM
const getRAMUsage = async () => {
  const query =
    '(1 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)) * 100';
  return await queryPrometheus(query);
};

// 🔥 STATUS (MOST IMPORTANT)
const getNodeStatus = async () => {
  const query = 'up{job="node"}';
  return await queryPrometheus(query);
};

module.exports = {
  getCPUUsage,
  getRAMUsage,
  getNodeStatus,
};