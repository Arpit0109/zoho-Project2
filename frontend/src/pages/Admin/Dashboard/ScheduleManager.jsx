import { useEffect, useState } from "react";
import styles from "./ScheduleManager.module.css";
import { LuCalendarClock } from "react-icons/lu";
import CreateScheduleModal from "./CreateScheduleModal";
import UpdateScheduleModal from "./UpdateScheduleModal";

function ScheduleManager() {
  const [schedules, setSchedules] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const formatCron = (cron) => {
    if (!cron) return "Custom Schedule";
    if (cron === "* * * * *") return "Every Minute";
    if (cron.startsWith("*/")) {
      const mins = cron.split(" ")[0].replace("*/", "");
      return `Every ${mins} min`;
    }
    if (cron === "0 * * * *") return "Every Hour";
    if (cron === "0 0 * * *") return "Every Day";
    return cron;
  };

  const fetchSchedules = async () => {
    const res = await fetch(`${API}/api/schedule`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setSchedules(data);
  };

  useEffect(() => {
    fetchSchedules();
    const interval = setInterval(fetchSchedules, 5000);
    return () => clearInterval(interval);
  }, []);

  const filtered = schedules.filter((s) => {
    const nodeName = s.nodeId?.name || s.nodeName || "";
    const nodeIp = s.nodeId?.ip || "";
    const command = s.command || "";
    const q = search.toLowerCase();
    return (
      nodeName.toLowerCase().includes(q) ||
      nodeIp.toLowerCase().includes(q) ||
      command.toLowerCase().includes(q)
    );
  });

  const start = async (id) => {
    await fetch(`${API}/api/schedule/start/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchSchedules();
  };

  const stop = async (id) => {
    await fetch(`${API}/api/schedule/stop/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchSchedules();
  };

  const remove = async (id) => {
    if (!confirm("Delete schedule?")) return;

    await fetch(`${API}/api/schedule/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchSchedules();
  };

  const createSchedule = async (data) => {
    try {
      const res = await fetch(`${API}/api/schedule/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        alert(result.error || "Failed ❌");
        return;
      }

      alert("Created ✅");
      setShowModal(false);
      fetchSchedules();
    } catch (err) {
      alert("Server error ❌");
    }
  };

  const updateSchedule = async (data) => {
    await fetch(`${API}/api/schedule/${data._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        command: data.command,
        cronTime: data.cronTime,
      }),
    });

    setEditData(null);
    fetchSchedules();
  };

  return (
    <div className={styles.container}>
      {/* 🔥 FIXED TOP BAR */}
      <div className={styles.topBar}>
        <div className={styles.title}>Automation Center</div>
        <div className={styles.controls}>
          <input
            className={styles.searchInput}
            placeholder="Search by name, IP, or command..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className={styles.createBtn}
            onClick={() => setShowModal(true)}
          >
            + Create Schedule
          </button>
        </div>
      </div>

      {/* 🔥 SCROLL AREA */}
      <div className={styles.gridWrapper}>
        <div className={styles.grid}>
          {filtered.map((s) => (
            <div key={s._id} className={styles.card}>
              <div className={styles.top}>
                <h3>{s.command}</h3>
                <span
                  className={
                    s.status === "running" ? styles.running : styles.stopped
                  }
                >
                  {s.status}
                </span>
              </div>

              <p className={styles.cron}>
                <LuCalendarClock className={styles.cronIcon} />
                {formatCron(s.cronTime)}
              </p>
              <p className={styles.node}>
                Node: {s.nodeId?.name || s.nodeName || ""} ({s.nodeId?.ip || ""}
                )
              </p>

              <div className={styles.actions}>
                {s.status === "running" ? (
                  <button onClick={() => stop(s._id)}>⏸ Stop</button>
                ) : (
                  <button onClick={() => start(s._id)}>▶ Run</button>
                )}

                <button onClick={() => setEditData(s)}>✏ Update</button>
                <button onClick={() => remove(s._id)}>🗑 Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODALS */}
      {showModal && (
        <CreateScheduleModal
          onClose={() => setShowModal(false)}
          onCreate={createSchedule}
        />
      )}

      {editData && (
        <UpdateScheduleModal
          data={editData}
          onClose={() => setEditData(null)}
          onUpdate={updateSchedule}
        />
      )}
    </div>
  );
}

export default ScheduleManager;
