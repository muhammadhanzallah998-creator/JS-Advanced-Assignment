import styles from './TransactionList.module.css'
const money = n => new Intl.NumberFormat('en-PK', { style:'currency', currency:'PKR', maximumFractionDigits:0 }).format(n)
export default function TransactionList({ transactions, onEdit, onDelete, query, setQuery, typeFilter, setTypeFilter }) {
  return <section className={styles.panel}>
    <div className={styles.header}><div><h2>Transactions</h2><p>Your latest income and expenses</p></div><span className={styles.count}>{transactions.length} records</span></div>
    <div className={styles.controls}><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search transactions..." aria-label="Search transactions" /><select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} aria-label="Filter by type"><option value="all">All types</option><option value="income">Income</option><option value="expense">Expense</option></select></div>
    {transactions.length === 0 ? <div className={styles.empty}><span>⌕</span><strong>No transactions found</strong><p>Try another search or add a new transaction.</p></div> :
      <div className={styles.items}>{transactions.map(t => <article className={styles.item} key={t.id}>
        <div className={`${styles.symbol} ${t.type === 'income' ? styles.income : styles.expense}`}>{t.type === 'income' ? '↗' : '↘'}</div>
        <div className={styles.details}><strong>{t.title}</strong><span>{t.category} · {new Date(`${t.date}T00:00:00`).toLocaleDateString('en-PK',{day:'numeric',month:'short',year:'numeric'})}</span>{t.note && <small>{t.note}</small>}</div>
        <div className={styles.amountArea}><strong className={t.type === 'income' ? styles.incomeText : styles.expenseText}>{t.type === 'income' ? '+' : '−'}{money(t.amount)}</strong><div className={styles.actions}><button onClick={() => onEdit(t)} aria-label={`Edit ${t.title}`}>Edit</button><button onClick={() => onDelete(t.id)} aria-label={`Delete ${t.title}`}>Delete</button></div></div>
      </article>)}</div>}
  </section>
}
