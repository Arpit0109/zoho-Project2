import { Outlet, NavLink } from "react-router-dom";
import styles from "./AdminLayout.module.css";

function AdminLayout() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>

        {/* 🔥 SIDEBAR */}
        <aside className={styles.sidebar}>
          <h2 className={styles.title}>NodeMonitor</h2>

          <nav className={styles.menu}>
            
            <NavLink to="/admin/dashboard" end
              className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              Dashboard
            </NavLink>

            <NavLink to="/admin/nodes"
              className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              Nodes Management
            </NavLink>

            <NavLink to="/admin/history"
              className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              History
            </NavLink>

            <NavLink to="/admin/schedule"
              className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              Schedules
            </NavLink>

            <NavLink to="/admin/alerts"
              className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              Alerts
            </NavLink>

            <NavLink to="/admin/users"
              className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              Users
            </NavLink>
              <NavLink to="/admin/CPUChart"
              className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              CPU Chart
            </NavLink>

          </nav>
        </aside>

        {/* 🔥 CONTENT */}
        <main className={styles.content}>
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default AdminLayout;