import { useState } from "react";
import styles from "./AddNodeModal.module.css";

function AddNodeModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    ip: "",
    username: "",
    password: "",
    group: "",
  });

  const handleSubmit = () => {
    if (!form.ip || !form.username || !form.password) return;
    onAdd(form);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>

        {/* HEADER */}
        <div className={styles.header}>
          <h3>Add New Node</h3>
          <button onClick={onClose} className={styles.close}>✕</button>
        </div>

        {/* FORM */}
        <div className={styles.form}>
          <input placeholder="IP Address" onChange={(e) => setForm({...form, ip: e.target.value})} />
          <input placeholder="Username" onChange={(e) => setForm({...form, username: e.target.value})} />
          <input type="password" placeholder="Password" onChange={(e) => setForm({...form, password: e.target.value})} />
          <input placeholder="Group (optional)" onChange={(e) => setForm({...form, group: e.target.value})} />
        </div>

        {/* ACTIONS */}
        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>Cancel</button>
          <button className={styles.add} onClick={handleSubmit}>Add Node</button>
        </div>

      </div>
    </div>
  );
}

export default AddNodeModal;