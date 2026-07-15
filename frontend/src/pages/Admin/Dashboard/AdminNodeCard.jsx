import styles from "./AdminNodeCard.module.css";

function AdminNodeCard({ node, onRun, onRestart, onDelete, checkbox }) {
  const isOnline = node.status === "online";

  return (
    <div className={styles.card}>
      {/* LEFT */}
      <div className={styles.left}>
        <h3 className={styles.ip}>
          {node.name}
          <span className={styles.ipSub}>({node.ip})</span>
        </h3>

        <p className={styles.group}>{node.group || "default"}</p>

        <p className={styles.metrics}>
          CPU: <span className={styles.cpu}>{isOnline ? node.cpu : "N/A"}</span>
          {" | "}
          RAM: <span className={styles.ram}>{isOnline ? node.ram : "N/A"}</span>
        </p>
      </div>

      {/* RIGHT */}
      <div className={styles.right}>
        <span className={isOnline ? styles.online : styles.offline}>
          {isOnline ? "ONLINE" : "OFFLINE"}
        </span>

        <div className={styles.actions}>
          <button className={styles.run} onClick={() => onRun(node)}>
            ▶ Run
          </button>

          <button
            className={styles.restart}
            onClick={() => onRestart && onRestart(node._id)}
          >
            🔄 Restart
          </button>

          <button className={styles.delete} onClick={() => onDelete(node._id)}>
            🗑 Delete
          </button>
        </div>
        {/* Checkbox at bottom right */}
        {checkbox && <div className={styles.checkboxWrapper}>{checkbox}</div>}
      </div>
    </div>
  );
}

export default AdminNodeCard;
