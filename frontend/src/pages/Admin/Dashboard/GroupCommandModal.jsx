import { useState } from "react";
import styles from "./GroupCommandModal.module.css";

function GroupCommandModal({ onClose, onRun }) {
  const [group, setGroup] = useState("");
  const [commands, setCommands] = useState("");

  const handleRun = () => {
    if (!group || !commands) return;

    const commandList = commands
      .split("\n")
      .map(c => c.trim())
      .filter(c => c !== "");

    onRun(group, commandList);
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>

        <h2>Run Group Commands</h2>

        <input
          type="text"
          placeholder="Enter group (e.g. testing)"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          className={styles.input}
        />

        <textarea
          placeholder={`Enter commands (one per line)\nexample:\nls\npwd\ndf -h`}
          value={commands}
          onChange={(e) => setCommands(e.target.value)}
          className={styles.textarea}
        />

        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>
            Cancel
          </button>

          <button className={styles.run} onClick={handleRun}>
            ▶ Run Commands
          </button>
        </div>

      </div>
    </div>
  );
}

export default GroupCommandModal;