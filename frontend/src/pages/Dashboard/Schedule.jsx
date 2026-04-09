import { useEffect, useState } from "react";
import styles from "./Schedule.module.css";

function Schedule({ limit }) {
  const [schedules, setSchedules] = useState([]);

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const fetchSchedules = async () => {
    try {
      const res = await fetch(`${API}/api/schedule`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setSchedules(data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  const displayedSchedules = limit ? schedules.slice(0, limit) : schedules;
  const gridClassName = limit ? styles.dashboardGrid : styles.scheduleGrid;

  return (
    <div className={gridClassName}>
      {displayedSchedules.map((s) => (
        <div key={s._id} className={styles.scheduleCard}>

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

          <p className={styles.cron}>{s.cronTime}</p>
          <p className={styles.node}>Node: {s.nodeId.ip}</p>

        </div>
      ))}
    </div>
  );
}

export default Schedule;