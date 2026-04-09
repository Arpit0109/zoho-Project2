import styles from "./StatusBadge.module.css";

function StatusBadge({ status }) {
  return (
    <span
      className={
        status === "online" ? styles.online : styles.offline
      }
    >
      {status}
    </span>
  );
}

export default StatusBadge;