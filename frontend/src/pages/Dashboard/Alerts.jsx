import { useEffect, useState, useCallback } from "react";
import styles from "./Alerts.module.css";

function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // 🔥 OPTIMIZED FETCH (useCallback prevents recreation)
  const fetchAlerts = useCallback(async () => {
    try {
      const res = await fetch(`${API}/api/nodes/alerts`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      // ✅ normalize data once
      const normalized = Array.isArray(data)
        ? data
        : data?.message
        ? [{ message: data.message, type: "info" }]
        : [];

      setAlerts(normalized);

    } catch (err) {
      console.log("Alert fetch error:", err);
      setAlerts([]);
    } finally {
      setLoading(false);
    }
  }, [API, token]);

  useEffect(() => {
    fetchAlerts();

    // 🔥 SMART REFRESH (only if tab active)
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchAlerts();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [fetchAlerts]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Alerts</h1>
        <span className={styles.count}>{alerts.length}</span>
      </div>

      {/* 🔄 LOADING */}
      {loading ? (
        <p className={styles.loading}>Loading alerts...</p>
      ) : alerts.length === 0 ? (
        <p className={styles.empty}>No alerts 🎉</p>
      ) : (
        <div className={styles.list}>
          {alerts.map((a, index) => (
            <div
              key={index}
              className={`${styles.card} ${
                a.type === "offline"
                  ? styles.offline
                  : a.type === "cpu"
                  ? styles.cpu
                  : a.type === "ram"
                  ? styles.ram
                  : styles.default
              }`}
            >
              <span className={styles.icon}>
                {a.type === "offline"
                  ? "❌"
                  : a.type === "cpu"
                  ? "⚡"
                  : a.type === "ram"
                  ? "🧠"
                  : "⚠️"}
              </span>

              <span>{a.message || "Unknown alert"}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Alerts;