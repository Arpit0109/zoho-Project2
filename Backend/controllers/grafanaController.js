const axios = require("axios");

const GRAFANA_URL = "http://192.168.56.101:3000";

const TOKEN = `Bearer ${process.env.GRAFANA_TOKEN}`;

// 🔥 RANGE QUERY FUNCTION
const fetchRange = async (query) => {
  const now = Math.floor(Date.now() / 1000);

  const res = await axios.get(
    `${GRAFANA_URL}/api/datasources/proxy/1/api/v1/query_range`,
    {
      params: {
        query,
        start: now - 300, // last 5 minutes
        end: now,
        step: 10, // every 10 sec
      },
      headers: { Authorization: TOKEN },
    }
  );

  return res.data.data.result;
};

const getMetrics = async (req, res) => {
  try {
    // 🔥 PROMETHEUS RANGE QUERIES
    const cpu = await fetchRange(
      '100 - (avg by(instance)(rate(node_cpu_seconds_total{mode="idle"}[1m])) * 100)'
    );

    const ram = await fetchRange(
      '(1 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)) * 100'
    );

    const disk = await fetchRange(
      '(1 - (node_filesystem_avail_bytes / node_filesystem_size_bytes)) * 100'
    );

    const status = await fetchRange('up');

    const nodes = {};
    let timestamps = [];

    // 🔥 CPU PROCESSING
    cpu.forEach((item) => {
      const rawIP = item.metric.instance;
      const ip = rawIP.replace(":9100", ""); // clean IP

      nodes[ip] = {
        cpu: item.values
          .slice(-20)
          .map((v) => parseFloat(parseFloat(v[1]).toFixed(2))),
        ram: [],
        disk: [],
        status: "unknown",
      };

      timestamps = item.values
        .slice(-20)
        .map((v) =>
          new Date(v[0] * 1000).toLocaleTimeString()
        );
    });

    // 🔥 RAM
    ram.forEach((item) => {
      const ip = item.metric.instance.replace(":9100", "");
      if (nodes[ip]) {
        nodes[ip].ram = item.values
          .slice(-20)
          .map((v) =>
            parseFloat(parseFloat(v[1]).toFixed(2))
          );
      }
    });

    // 🔥 DISK
    disk.forEach((item) => {
      const ip = item.metric.instance.replace(":9100", "");
      if (nodes[ip]) {
        nodes[ip].disk = item.values
          .slice(-20)
          .map((v) =>
            parseFloat(parseFloat(v[1]).toFixed(2))
          );
      }
    });

    // 🔥 STATUS
    status.forEach((item) => {
      const ip = item.metric.instance.replace(":9100", "");
      if (nodes[ip]) {
        const last =
          item.values[item.values.length - 1][1];

        nodes[ip].status =
          last === "1" ? "online" : "offline";
      }
    });

    // 🔥 FINAL RESPONSE
    res.json({
      timestamps,
      nodes,
    });

  } catch (err) {
    console.log("❌ ERROR:", err.message);
    res.status(500).json({ error: "Metrics fetch failed" });
  }
};

module.exports = { getMetrics };