import styles from "./NodeCard.module.css";

function NodeCard({ node }) {
  const isOnline = node.status === "online";

  return (
    <div className={styles.card}>
      <div className={styles.header}>

        <div>
          <h3>{node.ip}</h3>
          <p className={styles.group}>
            {node.group || "default"}
          </p>
        </div>

        <span
          className={
            isOnline ? styles.online : styles.offline
          }
        >
          {isOnline ? "ONLINE" : "OFFLINE"}
        </span>

      </div>

      <div className={styles.footer}>
        <p className={styles.metrics}>
          CPU: {isOnline ? node.cpu : "N/A"} | RAM:{" "}
          {isOnline ? node.ram : "N/A"}
        </p>
      </div>
    </div>
  );
}

export default NodeCard;