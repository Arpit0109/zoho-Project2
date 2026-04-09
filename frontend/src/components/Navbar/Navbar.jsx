import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <div className={styles.navbar}>
      <h2 className={styles.logo}>NodeMonitor</h2>

      <div className={styles.links}>
        <span>About</span>
        <span>Login</span>
      </div>
    </div>
  );
}

export default Navbar;