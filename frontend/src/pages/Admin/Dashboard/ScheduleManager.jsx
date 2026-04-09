import { useEffect, useState } from "react";
import styles from "./ScheduleManager.module.css";
import CreateScheduleModal from "./CreateScheduleModal";
import UpdateScheduleModal from "./UpdateScheduleModal";

function ScheduleManager() {
  const [schedules, setSchedules] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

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

  const filtered = schedules.filter(s =>
    s.command.toLowerCase().includes(search.toLowerCase())
  );

  // ▶ START
  const start = async (id) => {
    await fetch(`${API}/api/schedule/start/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchSchedules();
  };

  // ⏹ STOP
  const stop = async (id) => {
    await fetch(`${API}/api/schedule/stop/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchSchedules();
  };

  // ❌ DELETE
  const remove = async (id) => {
    if (!confirm("Delete schedule?")) return;

    await fetch(`${API}/api/schedule/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchSchedules();
  };

  // ➕ CREATE
const createSchedule = async (data) => {
  try {
    console.log("📤 Sending:", data);

    const res = await fetch(`${API}/api/schedule/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    console.log("📥 Response:", result);

    if (!res.ok) {
      alert(result.error || "Failed to create schedule ❌");
      return;
    }

    alert("Schedule Created ✅");

    setShowModal(false);
    fetchSchedules();

  } catch (err) {
    console.log("❌ ERROR:", err);
    alert("Server error ❌");
  }
};

  // ✏ UPDATE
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

      {/* 🔥 TOP BAR */}
      <div className={styles.topBar}>
        <input
          placeholder="Search command..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={() => setShowModal(true)}>
          + Create Schedule
        </button>
      </div>

      {/* 🔥 GRID */}
      <div className={styles.grid}>
        {filtered.map((s) => (
          <div key={s._id} className={styles.card}>

            <div className={styles.top}>
              <h3>{s.command}</h3>
              <span className={
                s.status === "running"
                  ? styles.running
                  : styles.stopped
              }>
                {s.status}
              </span>
            </div>

            <p className={styles.cron}>cron: {s.cronTime}</p>
            <p className={styles.node}>Node IP: {s.nodeId.ip}</p>

            {/* 🔥 ACTIONS */}
            <div className={styles.actions}>

              {/* 🔥 CONDITION BUTTON */}
              {s.status === "running" ? (
                <button onClick={() => stop(s._id)}>
                  ⏸ Stop
                </button>
              ) : (
                <button onClick={() => start(s._id)}>
                  ▶ Run
                </button>
              )}

              <button onClick={() => setEditData(s)}>
                ✏ Update
              </button>

              <button onClick={() => remove(s._id)}>
                🗑 Delete
              </button>

            </div>

          </div>
        ))}
      </div>

      {/* CREATE MODAL */}
      {showModal && (
        <CreateScheduleModal
          onClose={() => setShowModal(false)}
          onCreate={createSchedule}
        />
      )}

      {/* UPDATE MODAL */}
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