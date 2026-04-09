import { useState } from "react";
import styles from "./CreateScheduleModal.module.css";

const COMMANDS = [
  { label: "Restart Node", value: "sudo reboot" },
  { label: "Update System", value: "sudo apt update" },
  { label: "Check Disk Usage", value: "df -h" },
  { label: "Check Memory", value: "free -m" },
  { label: "Check CPU", value: "top -bn1" },
];

function CreateScheduleModal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    ip: "",
    command: "",
    interval: 1,
    unit: "minutes",
    customCommand: "",
  });

  // 🔥 Generate cron automatically
const generateCron = () => {
  const { interval, unit } = form;

  if (unit === "minutes") return `*/${interval} * * * *`;
  if (unit === "hours") return `0 */${interval} * * *`;

  return "* * * * *";
};

  const handleSubmit = () => {
    const finalCommand =
      form.command === "custom" ? form.customCommand : form.command;

    if (!form.ip || !finalCommand) return;

    onCreate({
      ip: form.ip,
      command: finalCommand,
      cronTime: generateCron(),
    });
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

        {/* HEADER */}
        <div className={styles.header}>
          <h3>Create Schedule</h3>
          <button onClick={onClose}>✕</button>
        </div>

        {/* FORM */}
        <div className={styles.form}>

          {/* Node IP */}
          <input
            placeholder="Node IP"
            value={form.ip}
            onChange={(e) => setForm({ ...form, ip: e.target.value })}
          />

          {/* Command Dropdown */}
          <select
            value={form.command}
            onChange={(e) =>
              setForm({ ...form, command: e.target.value })
            }
          >
            <option value="">Select Command</option>
            {COMMANDS.map((cmd, i) => (
              <option key={i} value={cmd.value}>
                {cmd.label}
              </option>
            ))}
            <option value="custom">Custom Command</option>
          </select>

          {/* Custom Command Input */}
          {form.command === "custom" && (
            <input
              placeholder="Enter custom command"
              value={form.customCommand}
              onChange={(e) =>
                setForm({ ...form, customCommand: e.target.value })
              }
            />
          )}

          {/* Interval Selector */}
          <div className={styles.intervalRow}>
            <input
              type="number"
              min="1"
              value={form.interval}
              onChange={(e) =>
                setForm({ ...form, interval: e.target.value })
              }
            />

          <select
  value={form.unit}
  onChange={(e) =>
    setForm({ ...form, unit: e.target.value })
  }
>
  <option value="minutes">Minutes</option>
  <option value="hours">Hours</option>
</select>
          </div>

          {/* Generated Cron (readonly) */}
          <input value={generateCron()} readOnly />

        </div>

        {/* ACTIONS */}
        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>
            Cancel
          </button>
          <button className={styles.create} onClick={handleSubmit}>
            Create
          </button>
        </div>

      </div>
    </div>
  );
}

export default CreateScheduleModal;