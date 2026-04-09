import { Outlet, NavLink } from "react-router-dom";
import styles from "./DashboardLayout.module.css";

function DashboardLayout() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <h2 className={styles.title}>NodeMonitor</h2>

          <nav className={styles.menu}>
            <NavLink to="/dashboard" end className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              Dashboard
            </NavLink>
            <NavLink to="/dashboard/nodes" className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              Nodes
            </NavLink>
            <NavLink to="/dashboard/history" className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              History
            </NavLink>
            <NavLink to="/dashboard/schedule" className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              Schedule
            </NavLink>
            <NavLink to="/dashboard/alerts" className={({isActive}) => isActive ? styles.navActive : styles.navItem}>
              Alerts
            </NavLink>
          </nav>
        </aside>

        {/* Content */}
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;