import styles from './ExpenseCard.module.css';

const icons = { Food:'🍽️',Transport:'🚕',Shopping:'🛍️',Bills:'🧾',Health:'💊',Entertainment:'🎬',Education:'📚',Other:'📌' };
const money = value => new Intl.NumberFormat('en-PK',{style:'currency',currency:'PKR',maximumFractionDigits:0}).format(value);
const prettyDate = value => new Date(`${value}T00:00:00`).toLocaleDateString('en-PK',{day:'numeric',month:'short',year:'numeric'});

export default function ExpenseCard({ expense, onEdit, onDelete }) {
  return <article className={styles.card}>
    <div className={styles.icon}>{icons[expense.category] || '📌'}</div>
    <div className={styles.info}><h3>{expense.title}</h3><p>{expense.category}<span>·</span>{prettyDate(expense.date)}</p>{expense.description && <small>{expense.description}</small>}</div>
    <strong className={styles.amount}>− {money(expense.amount)}</strong>
    <div className={styles.actions}><button onClick={()=>onEdit(expense)} aria-label={`Edit ${expense.title}`} title="Edit">✎</button><button className={styles.delete} onClick={()=>onDelete(expense.id)} aria-label={`Delete ${expense.title}`} title="Delete">⌫</button></div>
  </article>;
}
