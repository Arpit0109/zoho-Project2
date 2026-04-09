import { useEffect, useState } from "react";
import styles from "./AdminDashboard.module.css";

import AdminNodeCard from "../../../components/Dashboard/NodeCard";
import Schedule from "../../Admin/Dashboard/Schedule";
import Alerts from "../../Dashboard/Alerts";
import Users from "./Users";

function AdminDashboard() {
  const [nodes, setNodes] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    online: 0,
    offline: 0,
  });

  const [alertsCount, setAlertsCount] = useState(0); // ✅ NEW
  const [scheduleCount, setScheduleCount] = useState(0); // ✅ NEW

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // 🔥 NODES
  const fetchNodes = async () => {
    try {
      const res = await fetch(`${API}/api/nodes/metrics`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      setNodes(data);

      const total = data.length;
      const online = data.filter(n => n.status === "online").length;
      const offline = data.filter(n => n.status === "offline").length;

      setStats({ total, online, offline });

    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 ALERTS COUNT
  const fetchAlerts = async () => {
    try {
      const res = await fetch(`${API}/api/nodes/alerts`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setAlertsCount(Array.isArray(data) ? data.length : 0);

    } catch (err) {
      console.log(err);
      setAlertsCount(0);
    }
  };

  // 🔥 SCHEDULE COUNT
  const fetchSchedules = async () => {
    try {
      const res = await fetch(`${API}/api/schedule`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setScheduleCount(Array.isArray(data) ? data.length : 0);

    } catch (err) {
      console.log(err);
      setScheduleCount(0);
    }
  };

  useEffect(() => {
    fetchNodes();
    fetchAlerts();
    fetchSchedules();

    const interval = setInterval(() => {
      fetchNodes();
      fetchAlerts();
      fetchSchedules();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Dashboard</h1>

      {/* 🔥 TOP CARDS */}
      <div className={styles.topGrid}>

        <div className={styles.statCard}>
          <p>Total Nodes</p>
          <div className={styles.statRow}>
            <h2>{stats.total}</h2>
          </div>
          <span className={styles.subText}>Nodes Managed</span>
        </div>

        <div className={styles.statCard}>
          <p>Online Nodes</p>
          <div className={styles.statRow}>
            <h2>{stats.online}</h2>
            <span className={styles.badgeGreen}>Online</span>
          </div>
          <span className={styles.subText}>Active</span>
        </div>

        <div className={styles.statCard}>
          <p>Offline Nodes</p>
          <div className={styles.statRow}>
            <h2>{stats.offline}</h2>
            <span className={styles.badgeRed}>Offline</span>
          </div>
          <span className={styles.subText}>Down</span>
        </div>

        {/* 🔥 ALERTS (DYNAMIC) */}
        <div className={styles.statCard}>
          <p>Active Alerts</p>
          <div className={styles.statRow}>
            <h2>{alertsCount}</h2>
            <span
              className={
                alertsCount > 0
                  ? styles.badgeRed
                  : styles.badgeGreen
              }
            >
              {alertsCount > 0 ? "Alerts" : "Healthy"}
            </span>
          </div>
          <span className={styles.subText}>System Status</span>
        </div>

        {/* 🔥 SCHEDULES (DYNAMIC) */}
        <div className={styles.statCard}>
          <p>Scheduled Jobs</p>
          <div className={styles.statRow}>
            <h2>{scheduleCount}</h2>
          </div>
          <span className={styles.subText}>Scheduled Tasks</span>
        </div>

      </div>

      <div className={styles.sectionTitle}>Management & Control</div>

      {/* ROW 1 */}
      <div className={styles.row}>
        <div className={styles.col}>
          <div className={styles.cardBox}>
            <div className={styles.cardHeader}>Nodes</div>

            <div className={styles.gridCards}>
              {nodes.slice(0, 4).map((node, index) => (
                <AdminNodeCard key={index} node={node} />
              ))}
            </div>

          </div>
        </div>

        <div className={styles.col}>
          <div className={styles.cardBox}>
            <div className={styles.cardHeader}>Schedules</div>
            <Schedule limit={4} />
          </div>
        </div>
      </div>

      {/* ROW 2 */}
      <div className={styles.row}>
        <div className={styles.col}>
          <div className={styles.cardBox}>
            <div className={styles.cardHeader}>Active Alerts</div>
            <Alerts />
          </div>
        </div>

        <div className={styles.col}>
          <div className={styles.cardBox}>
            <div className={styles.cardHeader}>Users</div>
            <Users summaryOnly={true} />
          </div>
        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;