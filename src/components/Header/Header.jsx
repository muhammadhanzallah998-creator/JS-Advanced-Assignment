import styles from './Header.module.css'
export default function Header() {
  return <header className={styles.header}><div className={styles.inner}><div className={styles.brand}><span className={styles.logo}>₨</span><span>Pennywise</span></div><span className={styles.tag}>INCOME & EXPENSE TRACKER</span></div></header>
}
