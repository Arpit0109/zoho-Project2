import { useEffect, useRef, useState } from "react";
import styles from "./AdminDashboard.module.css";

import { BsServer, BsCpu } from "react-icons/bs";
import { TbTopologyStar3 } from "react-icons/tb";
import { MdCancel } from "react-icons/md";
import { AiOutlineWarning } from "react-icons/ai";

import { LuCalendarClock, LuMemoryStick, LuWorkflow } from "react-icons/lu";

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

  const [alertsCount, setAlertsCount] = useState(0);

  const [schedules, setSchedules] = useState([]);

  const [avgCPU, setAvgCPU] = useState("0%");
  const [avgRAM, setAvgRAM] = useState("0%");

  /* 🔥 ALERT STATES */
  const [showAlertPopup, setShowAlertPopup] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(false);

  /* 🔥 AUDIO */
  const audioRef = useRef(null);

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  /* 🔥 LOAD AUDIO */
  useEffect(() => {
    audioRef.current = new Audio("/alert.wav");

    audioRef.current.loop = true;

    audioRef.current.volume = 1;

    return () => {
      audioRef.current?.pause();
    };
  }, []);

  /* 🔥 UNLOCK AUDIO */
  useEffect(() => {
    const unlockAudio = () => {
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            audioRef.current.pause();

            audioRef.current.currentTime = 0;
          })
          .catch(() => {});
      }
    };

    window.addEventListener("click", unlockAudio, {
      once: true,
    });

    return () => {
      window.removeEventListener("click", unlockAudio);
    };
  }, []);

  /* 🔥 FETCH NODES */
  const fetchNodes = async () => {
    try {
      const res = await fetch(`${API}/api/nodes/metrics`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      setNodes(data);

      const total = data.length;

      const onlineNodes = data.filter((n) => n.status === "online");

      const online = onlineNodes.length;

      const offline = data.filter((n) => n.status === "offline").length;

      setStats({
        total,
        online,
        offline,
      });

      const cpu =
        onlineNodes.length > 0
          ? (
              onlineNodes.reduce((sum, n) => sum + parseFloat(n.cpu || 0), 0) /
              onlineNodes.length
            ).toFixed(2) + "%"
          : "0%";

      const ram =
        onlineNodes.length > 0
          ? (
              onlineNodes.reduce((sum, n) => sum + parseFloat(n.ram || 0), 0) /
              onlineNodes.length
            ).toFixed(2) + "%"
          : "0%";

      setAvgCPU(cpu);
      setAvgRAM(ram);
    } catch (err) {
      console.log(err);
    }
  };

  /* 🔥 FETCH ALERTS */
  const fetchAlerts = async () => {
    try {
      const res = await fetch(`${API}/api/nodes/alerts`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      setAlertsCount(Array.isArray(data) ? data.length : 0);
    } catch (err) {
      console.log(err);

      setAlertsCount(0);
    }
  };

  /* 🔥 FETCH SCHEDULES */
  const fetchSchedules = async () => {
    try {
      const res = await fetch(`${API}/api/schedule`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      setSchedules(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);

      setSchedules([]);
    }
  };

  /* 🔥 INITIAL LOAD */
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

  /* 🔥 ALERT DETECTION */
  useEffect(() => {
    if (alertsCount > 0) {
      setShowAlertPopup(true);

      if (!soundEnabled && audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setSoundEnabled(true);
          })
          .catch((err) => {
            console.log("Audio blocked:", err);
          });
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause();

        audioRef.current.currentTime = 0;
      }

      setSoundEnabled(false);

      setShowAlertPopup(false);
    }
  }, [alertsCount]);

  /* 🔥 STOP ALERT */
  const stopAlert = () => {
    if (audioRef.current) {
      audioRef.current.pause();

      audioRef.current.currentTime = 0;
    }

    setSoundEnabled(false);

    setShowAlertPopup(false);
  };

  const runningSchedules = schedules.filter(
    (s) => s.status === "running",
  ).length;

  const stoppedSchedules = schedules.filter(
    (s) => s.status !== "running",
  ).length;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Dashboard</h1>

      {/* 🔥 TOP GRID */}
      <div className={styles.topGrid}>
        {/* TOTAL */}
        <div className={`${styles.statCard} ${styles.blueCard}`}>
          <div className={styles.cardTop}>
            <p>Total Nodes</p>

            <div className={styles.iconBox}>
              <BsServer />
            </div>
          </div>

          <div className={styles.statRow}>
            <h2>{stats.total}</h2>
          </div>

          <span className={styles.subText}>Nodes Managed</span>
        </div>

        {/* ONLINE */}
        <div className={`${styles.statCard} ${styles.greenCard}`}>
          <div className={styles.cardTop}>
            <p>Online Nodes</p>

            <div className={styles.iconBox}>
              <TbTopologyStar3 />
            </div>
          </div>

          <div className={styles.statRow}>
            <h2>{stats.online}</h2>

            <span className={styles.badgeGreen}>Online</span>
          </div>

          <span className={styles.subText}>Active Nodes</span>
        </div>

        {/* OFFLINE */}
        <div className={`${styles.statCard} ${styles.redCard}`}>
          <div className={styles.cardTop}>
            <p>Offline Nodes</p>

            <div className={styles.iconBox}>
              <MdCancel />
            </div>
          </div>

          <div className={styles.statRow}>
            <h2>{stats.offline}</h2>

            <span className={styles.badgeRed}>Offline</span>
          </div>

          <span className={styles.subText}>Nodes Down</span>
        </div>

        {/* ALERTS */}
        <div
          className={`
            ${styles.statCard}
            ${styles.orangeCard}
            ${alertsCount > 0 ? styles.alertBlink : ""}
          `}
        >
          <div className={styles.cardTop}>
            <p>Active Alerts</p>

            <div className={styles.iconBox}>
              <AiOutlineWarning />
            </div>
          </div>

          <div className={styles.statRow}>
            <h2>{alertsCount}</h2>

            <span
              className={alertsCount > 0 ? styles.badgeRed : styles.badgeGreen}
            >
              {alertsCount > 0 ? "Alerts" : "Healthy"}
            </span>
          </div>

          <span className={styles.subText}>System Status</span>
        </div>

        {/* SCHEDULES */}
        <div className={`${styles.statCard} ${styles.purpleCard}`}>
          <div className={styles.cardTop}>
            <p>Scheduled Jobs</p>

            <div className={styles.iconBox}>
              <LuCalendarClock />
            </div>
          </div>

          <div className={styles.statRow}>
            <h2>{schedules.length}</h2>
          </div>

          <span className={styles.subText}>Automated Tasks</span>
        </div>
      </div>

      {/* 🔥 SECTION */}
      <div className={styles.sectionTitle}>Management & Control</div>

      {/* 🔥 ROW */}
      <div className={styles.row}>
        {/* CPU + RAM */}
        <div className={styles.col}>
          <div className={styles.cardBox}>
            <div className={styles.systemHeader}>
              <div className={styles.systemLeft}>
                <div className={styles.systemIcon}>
                  <BsCpu />
                </div>

                <div className={styles.systemText}>
                  <h3>System Usage</h3>

                  <p>Live node performance metrics</p>
                </div>
              </div>
            </div>

            <div className={styles.avgGrid}>
              {/* CPU */}
              <div className={styles.avgCard}>
                <div className={styles.avgTop}>
                  <div className={styles.avgIconBlue}>
                    <BsCpu />
                  </div>

                  <div className={styles.avgInfo}>
                    <p className={styles.metricTitle}>Processor Load</p>

                    <h3>{avgCPU}</h3>

                    <div className={styles.progress}>
                      <div
                        className={styles.progressBlue}
                        style={{
                          width: avgCPU,
                        }}
                      />
                    </div>

                    <span className={styles.avgSubBlue}>
                      Live CPU monitoring
                    </span>
                  </div>
                </div>
              </div>

              {/* RAM */}
              <div className={styles.avgCard}>
                <div className={styles.avgTop}>
                  <div className={styles.avgIconGreen}>
                    <LuMemoryStick />
                  </div>

                  <div className={styles.avgInfo}>
                    <p className={styles.metricTitle}>Memory Consumption</p>

                    <h3>{avgRAM}</h3>

                    <div className={styles.progress}>
                      <div
                        className={styles.progressGreen}
                        style={{
                          width: avgRAM,
                        }}
                      />
                    </div>

                    <span className={styles.avgSubGreen}>
                      Real-time RAM usage
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SCHEDULE */}
        <div className={styles.col}>
          <div className={styles.cardBox}>
            <div className={styles.scheduleHeader}>
              <div className={styles.scheduleLeft}>
                <div className={styles.scheduleIcon}>
                  <LuWorkflow />
                </div>

                <div className={styles.scheduleText}>
                  <h3>Automation Center</h3>

                  <p>Automated node operations</p>
                </div>
              </div>

              <div className={styles.scheduleStats}>
                <div className={styles.scheduleBadge}>
                  <span>{schedules.length}</span>

                  <small>Total</small>
                </div>

                <div className={styles.scheduleBadgeGreen}>
                  <span>{runningSchedules}</span>

                  <small>Running</small>
                </div>

                <div className={styles.scheduleBadgeRed}>
                  <span>{stoppedSchedules}</span>

                  <small>Stopped</small>
                </div>
              </div>
            </div>

            <Schedule limit={2} />
          </div>
        </div>
      </div>

      {/* SECOND ROW */}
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

      {/* 🔥 ALERT POPUP */}
      {showAlertPopup && alertsCount > 0 && (
        <div className={styles.alertPopup}>
          <div className={styles.alertPopupCard}>
            <div className={styles.alertPopupIcon}>
              <AiOutlineWarning />
            </div>

            <div className={styles.alertPopupText}>
              <h3>System Alert Detected</h3>

              <p>
                {alertsCount} active alert
                {alertsCount > 1 ? "s" : ""} found.
              </p>
            </div>

            <button className={styles.stopAlertBtn} onClick={stopAlert}>
              Stop Alarm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
