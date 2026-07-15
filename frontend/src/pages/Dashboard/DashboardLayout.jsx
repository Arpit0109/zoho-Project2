import { Outlet, NavLink } from "react-router-dom";
import { LuLayoutDashboard, LuCalendarDays, LuBell } from "react-icons/lu";
import { PiNetworkBold } from "react-icons/pi";
import { RiHistoryLine } from "react-icons/ri";
import { TbCpu } from "react-icons/tb";
import styles from "./DashboardLayout.module.css";

function DashboardLayout() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.logoBox}>
            <div className={styles.logoIcon}>⚡</div>
            <h2 className={styles.title}>NodeMonitor</h2>
          </div>

          <nav className={styles.menu}>
            <NavLink
              to="/dashboard"
              end
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <LuLayoutDashboard className={styles.icon} />
              Dashboard
            </NavLink>

            <NavLink
              to="/dashboard/nodes"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <PiNetworkBold className={styles.icon} />
              Nodes
            </NavLink>
            <NavLink
              to="/dashboard/schedule"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <LuCalendarDays className={styles.icon} />
              Schedule
            </NavLink>
            <NavLink
              to="/dashboard/alerts"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <LuBell className={styles.icon} />
              Alerts
            </NavLink>

            <NavLink
              to="/dashboard/history"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <RiHistoryLine className={styles.icon} />
              History
            </NavLink>

            <NavLink
              to="/dashboard/CPUChart"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <TbCpu className={styles.icon} />
              CPU Analytics
            </NavLink>
          </nav>

          <div className={styles.systemCard}>
            <span className={styles.dot}></span>
            <div>
              <h4>System Status</h4>
              <p>All Systems Operational</p>
            </div>
          </div>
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
