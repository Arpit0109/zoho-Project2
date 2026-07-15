import { useEffect, useState } from "react";
import styles from "./Schedule.module.css";
import { LuCalendarClock } from "react-icons/lu";
import { GoDotFill } from "react-icons/go";

function Schedule({ limit }) {
  const [schedules, setSchedules] = useState([]);
  const [search, setSearch] = useState("");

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

  const filteredSchedules = schedules.filter((s) => {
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

  const displayedSchedules = limit
    ? filteredSchedules.slice(0, limit)
    : filteredSchedules;

  const gridClassName = limit ? styles.dashboardGrid : styles.scheduleGrid;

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

  return (
    <>
      <div className={styles.header}>
        <div className={styles.titleWrap}>
          <LuCalendarClock className={styles.titleIcon} />
          <h1 className={styles.title}>Schedules</h1>
        </div>
        {/* <input
          type="text"
          className={styles.inputSearch}
          placeholder="Search schedules..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        /> */}
      </div>

      <div className={gridClassName}>
        {displayedSchedules.map((s) => (
          <div key={s._id} className={styles.scheduleCard}>
            <div className={styles.top}>
              <div>
                <h3 className={styles.command}>{s.command}</h3>

                <p className={styles.cron}>
                  <LuCalendarClock className={styles.cronIcon} />
                  {formatCron(s.cronTime)}
                </p>
              </div>

              <span
                className={
                  s.status === "running" ? styles.running : styles.stopped
                }
              >
                <GoDotFill />
                {s.status}
              </span>
            </div>

            <div className={styles.bottom}>
              <p className={styles.node}>
                Node:
                <span className={styles.nodeName}>
                  {s.nodeId?.name || s.nodeName}
                </span>
                <span className={styles.ip}>({s.nodeId?.ip || ""})</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Schedule;
