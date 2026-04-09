import { useEffect, useState } from "react";
import styles from "./History.module.css";

function History() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [history, setHistory] = useState([]);

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const fetchHistory = async () => {
    try {
      const res = await fetch(`${API}/api/nodes/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const clearHistory = async () => {
    if (!confirm("Are you sure to clear all history?")) return;

    await fetch(`${API}/api/nodes/history`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchHistory();
  };

  const filteredHistory = history.filter((item) => {
    const matchSearch =
      item.ip?.toLowerCase().includes(search.toLowerCase()) ||
      item.command?.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "all" || item.status === statusFilter;

    return matchSearch && matchStatus;
  });

  const formatTime = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className={styles.container}>

      {/* HEADER */}
      <div className={styles.header}>
        <h2>Command History</h2>

        <div className={styles.controls}>
          <input className={styles.inputSearch}
            placeholder="Search History..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>

          <button onClick={clearHistory} className={styles.clearBtn}>
            Clear History
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className={styles.table}>

        <div className={styles.rowHeader}>
          <span>Node IP</span>
          <span>Command</span>
          <span>Timestamp</span>
          <span>Status</span>
        </div>

        {filteredHistory.map((item) => (
          <div key={item._id} className={styles.row}>

            <span>{item.ip}</span>
            <span className={styles.command}>{item.command}</span>
            <span>{formatTime(item.createdAt)}</span>

            {/* 🔥 FIXED STATUS */}
            <div className={styles.statusWrapper}>
              <span
                className={
                  item.status === "success"
                    ? styles.success
                    : styles.failed
                }
              >
                {item.status}
              </span>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default History;