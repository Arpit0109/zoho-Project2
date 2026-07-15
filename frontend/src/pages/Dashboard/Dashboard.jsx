import { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";

import { TbCpu, TbDeviceDesktopAnalytics } from "react-icons/tb";

import { LuMemoryStick } from "react-icons/lu";

import NodeCard from "../../components/Dashboard/NodeCard";
import HistoryList from "../../components/Dashboard/HistoryList";
import ScheduleManager from "./Schedule";

function Dashboard() {
  const [nodes, setNodes] = useState([]);
  const [history, setHistory] = useState([]);

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const fetchNodes = async () => {
    const res = await fetch(`${API}/api/nodes/metrics`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setNodes(data);
  };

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

  const onlineNodes = nodes.filter((n) => n.status === "online");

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
      {/* 🔥 HEADER */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>

          <p className={styles.subtitle}>
            Monitor your infrastructure and system health
          </p>
        </div>
      </div>

      {/* 🔥 METRICS */}
      <div className={styles.metrics}>
        <div className={`${styles.metricCard} ${styles.blueCard}`}>
          <div className={styles.metricTop}>
            <div>
              <p>Average CPU Usage</p>
              <h2>{avgCPU}</h2>
            </div>

            <div className={styles.metricIconBlue}>
              <TbCpu />
            </div>
          </div>
        </div>

        <div className={`${styles.metricCard} ${styles.purpleCard}`}>
          <div className={styles.metricTop}>
            <div>
              <p>Average RAM Usage</p>
              <h2>{avgRAM}</h2>
            </div>

            <div className={styles.metricIconPurple}>
              <LuMemoryStick />
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 MAIN GRID */}
      <div className={styles.mainGrid}>
        {/* 🔥 NODES */}
        <div className={styles.cardBox}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionLeft}>
              <TbDeviceDesktopAnalytics className={styles.sectionIcon} />

              <h2 className={styles.sectionTitle}>Nodes</h2>
            </div>
          </div>

          <div className={styles.nodeGrid}>
            {nodes.slice(0, 2).map((node) => (
              <NodeCard key={node.ip} node={node} />
            ))}
          </div>
        </div>

        {/* 🔥 SCHEDULE */}
        <div className={styles.cardBox}>
          <ScheduleManager limit={2} />
        </div>
      </div>

      {/* 🔥 HISTORY */}
      <div className={styles.cardBox}>
        <h2 className={styles.sectionTitle}>Recent Activity</h2>

        <HistoryList history={history} />
      </div>
    </div>
  );
}

export default Dashboard;
