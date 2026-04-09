import { useState } from "react";
import styles from "./CommandModal.module.css";

function CommandModal({ onClose, onRun }) {
  const [command, setCommand] = useState("");

  const handleSubmit = () => {
    if (!command.trim()) return;
    onRun(command);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>

        {/* HEADER */}
        <div className={styles.header}>
          <h3>Run Command</h3>
          <button onClick={onClose} className={styles.close}>✕</button>
        </div>

        {/* INPUT */}
        <div className={styles.body}>
          <label>Command</label>
          <input
            type="text"
            placeholder="e.g. uptime / ls / docker ps"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
          />
        </div>

        {/* FOOTER */}
        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>
            Cancel
          </button>
          <button className={styles.run} onClick={handleSubmit}>
            Run Command
          </button>
        </div>

      </div>
    </div>
  );
}

export default CommandModal;