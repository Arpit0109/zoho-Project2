import { useEffect, useState } from "react";
import styles from "./Schedule.module.css";

import { LuCalendarClock } from "react-icons/lu";
import { HiOutlineServer } from "react-icons/hi";
import { GoDotFill } from "react-icons/go";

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

  // 🔥 HUMAN READABLE CRON
  const formatCron = (cron) => {
    if (!cron) return "Custom Schedule";

    if (cron === "* * * * *") return "Every Minute";

    if (cron.startsWith("*/")) {
      const mins = cron.split(" ")[0].replace("*/", "");
      return `Every ${mins} Minutes`;
    }

    if (cron === "0 * * * *") return "Every Hour";

    if (cron === "0 0 * * *") return "Every Day";

    if (cron === "0 0 * * 0") return "Every Week";

    return cron;
  };

  return (
    <div className={styles.grid}>
      {displayedSchedules.map((s) => (
        <div key={s._id} className={styles.card}>
          {/* 🔥 TOP */}
          <div className={styles.top}>
            <h3>{s.command}</h3>

            <span
              className={
                s.status === "running" ? styles.running : styles.stopped
              }
            >
              <GoDotFill />
              {s.status}
            </span>
          </div>

          {/* 🔥 CRON */}
          <p className={styles.cron}>
            <LuCalendarClock />
            {formatCron(s.cronTime)}
          </p>

          {/* 🔥 NODE */}
          <div className={styles.node}>
            <HiOutlineServer />

            <span>{s.nodeId?.name || s.nodeName || ""}</span>

            <small>({s.nodeId?.ip || ""})</small>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Schedule;
