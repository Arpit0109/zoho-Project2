import { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";

import NodeCard from "../../components/Dashboard/NodeCard";
import HistoryList from "../../components/Dashboard/HistoryList";
import Schedule from "../Admin/Dashboard/Schedule";

function Dashboard() {
  const [nodes, setNodes] = useState([]);
  const [history, setHistory] = useState([]);

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // ✅ USE METRICS API ONLY
  const fetchNodes = async () => {
    const res = await fetch(`${API}/api/nodes/metrics`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setNodes(data.slice(0, 4)); // latest 4
  };

  // HISTORY
  const fetchHistory = async () => {
    const res = await fetch(`${API}/api/nodes/history`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setHistory(data.slice(0, 5));
  };

  useEffect(() => {
    fetchNodes();
    fetchHistory();

    const interval = setInterval(fetchNodes, 5000);
    return () => clearInterval(interval);
  }, []);

  // 🔥 CALCULATED METRICS
  const onlineNodes = nodes.filter(n => n.status === "online");

  const avgCPU =
    onlineNodes.length > 0
      ? (
          onlineNodes.reduce((sum, n) => sum + parseFloat(n.cpu), 0) /
          onlineNodes.length
        ).toFixed(2) + "%"
      : "N/A";

  const avgRAM =
    onlineNodes.length > 0
      ? (
          onlineNodes.reduce((sum, n) => sum + parseFloat(n.ram), 0) /
          onlineNodes.length
        ).toFixed(2) + "%"
      : "N/A";

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Dashboard</h1>

      {/* ✅ METRICS */}
      <div className={styles.metrics}>
        <div className={styles.metricCard}>
          <p>Avg CPU Usage</p>
          <h2>{avgCPU}</h2>
        </div>

        <div className={styles.metricCard}>
          <p>Avg RAM Usage</p>
          <h2>{avgRAM}</h2>
        </div>
      </div>

      {/* ROW */}
      <div className={styles.row}>

        {/* NODES */}
        <div className={styles.col}>
          <div className={styles.cardBox}>
            <h2>Nodes</h2>

            <div className={styles.nodeGrid}>
              {nodes.slice(0, 4).map((node) => (
                <NodeCard key={node.ip} node={node} />
              ))}
            </div>

          </div>
        </div>

        {/* SCHEDULE */}
        <div className={styles.col}>
          <div className={styles.cardBox}>
            <h2>Schedules</h2>
            <Schedule limit={4} viewAllLink="/dashboard/schedule" />
          </div>
        </div>

      </div>

      {/* HISTORY */}
      <div className={styles.cardBox}>
        <h2>Recent Activity</h2>
        <HistoryList history={history} />
      </div>

    </div>
  );
}

export default Dashboard;