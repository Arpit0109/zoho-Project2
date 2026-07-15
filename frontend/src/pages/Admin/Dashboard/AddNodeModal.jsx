import { useState } from "react";
import styles from "./AddNodeModal.module.css";

function AddNodeModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: "",
    ip: "",
    username: "",
    password: "",
    group: "",
  });

  const handleSubmit = async () => {
    if (!form.name || !form.ip || !form.username || !form.password) return;
    if (typeof onAdd !== "function") return;
    await onAdd(form);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* HEADER */}
        <div className={styles.header}>
          <h3>Add New Node</h3>
          <button onClick={onClose} className={styles.close}>
            ✕
          </button>
        </div>

        {/* FORM */}

        <div className={styles.form}>
          <input
            placeholder="Node Name (unique)"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="IP Address"
            onChange={(e) => setForm({ ...form, ip: e.target.value })}
          />
          <input
            placeholder="Username"
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <input
            placeholder="Group (optional)"
            onChange={(e) => setForm({ ...form, group: e.target.value })}
          />
        </div>

        {/* ACTIONS */}
        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>
            Cancel
          </button>
          <button type="button" className={styles.add} onClick={handleSubmit}>
            Add Node
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddNodeModal;
