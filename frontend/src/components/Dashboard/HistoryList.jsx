import styles from "./HistoryList.module.css";

function formatTime(date) {
  if (!date) return "";

  const d = new Date(date);

  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function HistoryList({ history = [] }) {
  return (
    <div className={styles.list}>
      {history.map((item) => (
        <div key={item._id} className={styles.item}>

          <div className={styles.left}>
            <div className={styles.ip}>{item.ip}</div>

            <span className={styles.sep} />

            <div className={styles.cmd}>{item.command}</div>
          </div>

          {/* RIGHT SIDE */}
          <div className={styles.right}>

            <div className={styles.time}>
              {formatTime(item.createdAt)}
            </div>

            <span
              className={
                item.status === "success"
                  ? styles.success
                  : styles.failed
              }
            >
              {item.status === "success" ? "Success" : "Failed"}
            </span>

          </div>

        </div>
      ))}
    </div>
  );
}

export default HistoryList;