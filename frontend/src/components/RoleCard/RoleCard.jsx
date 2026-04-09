import styles from "./RoleCard.module.css";

function RoleCard({ title, desc, buttonText, type, onClick }) {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      <p>{desc}</p>

      <button
        onClick={onClick}
        className={
          type === "admin" ? styles.adminBtn : styles.userBtn
        }
      >
        {buttonText}
      </button>
    </div>
  );
}

export default RoleCard;