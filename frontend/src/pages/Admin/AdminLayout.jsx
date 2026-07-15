import { Outlet, NavLink } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuCalendarDays,
  LuBell,
  LuUsers,
} from "react-icons/lu";

import { PiNetworkBold } from "react-icons/pi";
import { RiHistoryLine } from "react-icons/ri";
import { TbCpu } from "react-icons/tb";
import { GoDotFill } from "react-icons/go";

import styles from "./AdminLayout.module.css";

function AdminLayout() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* 🔥 SIDEBAR */}
        <aside className={styles.sidebar}>
          {/* 🔥 LOGO */}
          <div className={styles.logoBox}>
            <div className={styles.logoIcon}>⚡</div>
            <h2 className={styles.title}>NodeMonitor</h2>
          </div>

          {/* 🔥 MENU */}
          <nav className={styles.menu}>
            <NavLink
              to="/admin/dashboard"
              end
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <LuLayoutDashboard className={styles.icon} />
              Dashboard
            </NavLink>

            <NavLink
              to="/admin/nodes"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <PiNetworkBold className={styles.icon} />
              Nodes Management
            </NavLink>

            <NavLink
              to="/admin/schedule"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <LuCalendarDays className={styles.icon} />
              Automation Center
            </NavLink>

            <NavLink
              to="/admin/alerts"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <LuBell className={styles.icon} />
              Alerts
            </NavLink>

            <NavLink
              to="/admin/history"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <RiHistoryLine className={styles.icon} />
              History
            </NavLink>
            <NavLink
              to="/admin/CPUChart"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <TbCpu className={styles.icon} />
              CPU Analytics
            </NavLink>

            <NavLink
              to="/admin/users"
              className={({ isActive }) =>
                isActive ? styles.navActive : styles.navItem
              }
            >
              <LuUsers className={styles.icon} />
              Users
            </NavLink>
          </nav>

          {/* 🔥 SYSTEM STATUS */}
          <div className={styles.systemCard}>
            <GoDotFill className={styles.dot} />

            <div>
              <h4>System Status</h4>
              <p>All Systems Operational</p>
            </div>
          </div>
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
