import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>✓</span>
        <h2>TaskFlow</h2>
      </div>

      <p className={styles.tagline}>
        Organize your day, achieve your goals.
      </p>
    </header>
  );
}

export default Header;