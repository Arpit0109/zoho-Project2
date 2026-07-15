import { useEffect, useState } from "react";
import styles from "./AllUser.module.css";

import { LuUsers, LuShieldCheck, LuUser, LuMail } from "react-icons/lu";

function AllUser() {
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);

  const [roleCounts, setRoleCounts] = useState({
    admin: 0,
    user: 0,
  });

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

      setTotalUsers(data.length);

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
      {/* 🔥 HEADER */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.iconBox}>
            <LuUsers />
          </div>

          <div>
            <h2 className={styles.title}>User Management</h2>

            <p className={styles.subtitle}>Monitor and manage platform users</p>
          </div>
        </div>

        <div className={styles.totalBadge}>
          <span>{totalUsers}</span>

          <small>Total Users</small>
        </div>
      </div>

      {/* 🔥 ROLE STATS */}
      <div className={styles.roleRow}>
        <div className={styles.roleCardBlue}>
          <div className={styles.roleLeft}>
            <div className={styles.roleIconBlue}>
              <LuShieldCheck />
            </div>

            <div>
              <p>Administrators</p>

              <h3>{roleCounts.admin}</h3>
            </div>
          </div>
        </div>

        <div className={styles.roleCardPurple}>
          <div className={styles.roleLeft}>
            <div className={styles.roleIconPurple}>
              <LuUser />
            </div>

            <div>
              <p>Standard Users</p>

              <h3>{roleCounts.user}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 TABLE */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>User Account</th>

              <th>Status</th>

              <th>Role</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                {/* USER */}
                <td>
                  <div className={styles.userInfo}>
                    <div className={styles.userAvatar}>
                      <LuMail />
                    </div>

                    <div className={styles.userText}>
                      <span className={styles.email}>{u.email}</span>

                      <small>Platform access account</small>
                    </div>
                  </div>
                </td>

                {/* STATUS */}
                <td>
                  <div className={styles.statusBox}>
                    <span className={styles.statusDot}></span>

                    <span className={styles.statusText}>Active</span>
                  </div>
                </td>

                {/* ROLE */}
                <td>
                  <span
                    className={u.role === "admin" ? styles.admin : styles.user}
                  >
                    {u.role === "admin" ? "Administrator" : "User"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AllUser;
