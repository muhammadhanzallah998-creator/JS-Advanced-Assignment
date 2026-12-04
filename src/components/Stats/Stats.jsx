import styles from "./Stats.module.css";

function Stats() {
  return (
    <section className={styles.stats}>
      <div className={styles.statCard}>
        <span className={styles.icon}>📋</span>
        <div>
          <h3>12</h3>
          <p>Total Tasks</p>
        </div>
      </div>

      <div className={styles.statCard}>
        <span className={styles.icon}>✓</span>
        <div>
          <h3>08</h3>
          <p>Completed</p>
        </div>
      </div>

      <div className={styles.statCard}>
        <span className={styles.icon}>◷</span>
        <div>
          <h3>04</h3>
          <p>Pending</p>
        </div>
      </div>
    </section>
  );
}

export default Stats;