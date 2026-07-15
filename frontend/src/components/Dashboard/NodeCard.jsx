import styles from "./NodeCard.module.css";

import { GoDotFill } from "react-icons/go";
import { TbCpu } from "react-icons/tb";
import { LuMemoryStick } from "react-icons/lu";

function NodeCard({ node }) {
  const isOnline = node.status === "online";

  return (
    <div
      className={`${styles.card} ${
        isOnline ? styles.onlineCard : styles.offlineCard
      }`}
    >
      {/* 🔥 HEADER */}
      <div className={styles.header}>
        <div className={styles.info}>
          <h3 className={styles.title}>
            {node.name}

            <span className={styles.ip}>({node.ip})</span>
          </h3>

          <p className={styles.group}>{node.group || "default"}</p>
        </div>

        <span className={isOnline ? styles.online : styles.offline}>
          <GoDotFill />

          {isOnline ? "ONLINE" : "OFFLINE"}
        </span>
      </div>

      {/* 🔥 METRICS */}
      <div className={styles.footer}>
        {/* CPU */}
        <div className={styles.metricBox}>
          <div className={styles.metricTop}>
            <TbCpu className={styles.metricIcon} />

            <span>CPU</span>
          </div>

          <strong>{isOnline ? node.cpu : "N/A"}</strong>

          <div className={styles.progress}>
            <div
              className={styles.cpuBar}
              style={{
                width: isOnline ? node.cpu : "0%",
              }}
            />
          </div>
        </div>

        {/* RAM */}
        <div className={styles.metricBox}>
          <div className={styles.metricTop}>
            <LuMemoryStick className={styles.metricIcon} />

            <span>RAM</span>
          </div>

          <strong>{isOnline ? node.ram : "N/A"}</strong>

          <div className={styles.progress}>
            <div
              className={styles.ramBar}
              style={{
                width: isOnline ? node.ram : "0%",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NodeCard;
