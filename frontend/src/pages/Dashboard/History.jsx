import { useEffect, useState } from "react";
import styles from "./History.module.css";

import { HiOutlineClock, HiOutlineCommandLine } from "react-icons/hi2";

import { LuServer, LuTerminal, LuTrash2 } from "react-icons/lu";

import { HiOutlineCheckCircle, HiOutlineXCircle } from "react-icons/hi";

function History() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [history, setHistory] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const fetchHistory = async () => {
    try {
      const res = await fetch(`${API}/api/nodes/history`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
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
    if (!confirm("Are you sure to clear history?")) return;

    try {
      await fetch(`${API}/api/nodes/history`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchHistory();
    } catch (err) {
      console.log(err);
    }
  };

  const filteredHistory = history.filter((item) => {
    const matchSearch =
      item.ip?.toLowerCase().includes(search.toLowerCase()) ||
      item.command?.toLowerCase().includes(search.toLowerCase());

    const matchStatus = statusFilter === "all" || item.status === statusFilter;

    return matchSearch && matchStatus;
  });

  const formatTime = (date) => {
    return new Date(date).toLocaleString();
  };

  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);

    const hours = Math.floor(seconds / 3600);

    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days}d ago`;
    }

    if (hours > 0) {
      return `${hours}h ago`;
    }

    const mins = Math.floor(seconds / 60);

    return `${mins}m ago`;
  };

  return (
    <div className={styles.container}>
      {/* 🔥 HEADER */}
      <div className={styles.header}>
        <div className={styles.titleWrap}>
          <div className={styles.titleIcon}>
            <HiOutlineCommandLine />
          </div>

          <div>
            <h1 className={styles.title}>Command History</h1>

            <p className={styles.subtitle}>
              Monitor executed commands and outputs
            </p>
          </div>
        </div>

        <div className={styles.controls}>
          <input
            className={styles.inputSearch}
            placeholder="Search History..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className={styles.select}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All</option>

            <option value="success">Success</option>

            <option value="failed">Failed</option>
          </select>

          {user?.role === "admin" && (
            <button onClick={clearHistory} className={styles.clearBtn}>
              <LuTrash2 />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* 🔥 HISTORY LIST */}
      <div className={styles.historyList}>
        {filteredHistory.map((item) => (
          <div key={item._id} className={styles.card}>
            {/* 🔥 TOP */}
            <div className={styles.cardTop}>
              <div className={styles.left}>
                <div className={styles.nodeIcon}>
                  <LuServer />
                </div>

                <div>
                  <h3 className={styles.node}>{item.nodeName || "Node"}</h3>

                  <p className={styles.ip}>{item.ip}</p>
                </div>
              </div>

              <span
                className={
                  item.status === "success" ? styles.success : styles.failed
                }
              >
                {item.status === "success" ? (
                  <HiOutlineCheckCircle />
                ) : (
                  <HiOutlineXCircle />
                )}

                {item.status}
              </span>
            </div>

            {/* 🔥 COMMAND */}
            <div className={styles.commandBox}>
              <div className={styles.commandLabel}>
                <LuTerminal />
                Command
              </div>

              <p className={styles.command}>{item.command}</p>
            </div>

            {/* 🔥 OUTPUT */}
            <div className={styles.outputWrapper}>
              <div className={styles.outputLabel}>Output</div>

              <pre className={styles.output}>
                {item.output?.trim() || "No Output"}
              </pre>
            </div>

            {/* 🔥 FOOTER */}
            <div className={styles.footer}>
              <div className={styles.time}>
                <HiOutlineClock />

                <div>
                  <span>{formatTime(item.createdAt)}</span>

                  <small>{getTimeAgo(item.createdAt)}</small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;
