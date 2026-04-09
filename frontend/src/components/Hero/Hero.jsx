import styles from "./Hero.module.css";

function Hero() {
  return (
    <div className={styles.hero}>
      <h1>
        Monitor. Execute. <span>Automate.</span>
      </h1>
      <p>
        Control and monitor your distributed nodes in real-time
      </p>
    </div>
  );
}

export default Hero;