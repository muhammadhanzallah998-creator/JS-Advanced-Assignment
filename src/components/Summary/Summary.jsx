import styles from './Summary.module.css'
const money = n => new Intl.NumberFormat('en-PK', { style:'currency', currency:'PKR', maximumFractionDigits:0 }).format(n)
export default function Summary({ totals }) {
  const cards = [
    { label:'Total Income', value:totals.income, icon:'↗', tone:'income', detail:'Money received' },
    { label:'Total Expenses', value:totals.expense, icon:'↘', tone:'expense', detail:'Money spent' },
    { label:'Available Balance', value:totals.balance, icon:'₨', tone:'balance', detail:'Income minus expenses' },
  ]
  return <section className={styles.grid}>{cards.map(card => <article className={styles.card} key={card.label}><div className={styles.top}><span>{card.label}</span><span className={`${styles.icon} ${styles[card.tone]}`}>{card.icon}</span></div><strong className={styles.value}>{money(card.value)}</strong><span className={styles.detail}>{card.detail}</span></article>)}</section>
}
