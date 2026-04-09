import { useState } from "react";
import styles from "./CreateScheduleModal.module.css";

function UpdateScheduleModal({ data, onClose, onUpdate }) {
  const [form, setForm] = useState({
    _id: data._id,
    command: data.command,
    cronTime: data.cronTime,
  });

  const handleSubmit = () => {
    onUpdate(form);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

        <div className={styles.header}>
          <h3>Update Schedule</h3>
          <button onClick={onClose}>✕</button>
        </div>

        <div className={styles.form}>
          <input
            value={form.command}
            onChange={(e) =>
              setForm({ ...form, command: e.target.value })
            }
          />

          <input
            value={form.cronTime}
            onChange={(e) =>
              setForm({ ...form, cronTime: e.target.value })
            }
          />
        </div>

        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>
            Cancel
          </button>
          <button className={styles.create} onClick={handleSubmit}>
            Update
          </button>
        </div>

      </div>
    </div>
  );
}

export default UpdateScheduleModal;