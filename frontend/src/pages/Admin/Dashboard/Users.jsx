import { useEffect, useState } from "react";
import styles from "./Users.module.css";

function Users({ summaryOnly = false }) {
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [roleCounts, setRoleCounts] = useState({ admin: 0, user: 0 });

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API}/api/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setUsers(data);

      const adminCount = data.filter((u) => u.role === "admin").length;
      const userCount = data.filter((u) => u.role === "user").length;
      const total = data.length;
      setTotalUsers(total);
      setRoleCounts({
        admin: adminCount,
        user: userCount,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        {summaryOnly ? (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontWeight: 700, fontSize: 17 }}>
              All Users: {totalUsers}
            </span>
          </div>
        ) : (
          <div>
            <h2 className={styles.title}>Users</h2>
            <p className={styles.subtitle}>Manage system users</p>
          </div>
        )}
      </div>

      <div className={styles.roleRow}>
        <div className={styles.roleCard}>
          <span>👑 Admin</span>
          <strong>{roleCounts.admin}</strong>
        </div>

        <div className={styles.roleCard}>
          <span>👤 User</span>
          <strong>{roleCounts.user}</strong>
        </div>
      </div>

      {!summaryOnly && (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td className={styles.email}>{u.email}</td>

                  <td>
                    <span
                      className={
                        u.role === "admin" ? styles.admin : styles.user
                      }
                    >
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Users;
