import { useEffect, useState } from 'react';
import styles from './ExpenseForm.module.css';

const empty = { title:'', amount:'', category:'Food', date:new Date().toISOString().slice(0,10), description:'' };

export default function ExpenseForm({ onSave, editingExpense, onCancelEdit }) {
  const [form, setForm] = useState(empty);
  useEffect(() => { setForm(editingExpense ? { ...editingExpense, amount:String(editingExpense.amount) } : empty); }, [editingExpense]);
  const update = event => setForm({ ...form, [event.target.name]:event.target.value });
  const submit = event => {
    event.preventDefault();
    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0 || !form.date) return;
    onSave({ ...form, title:form.title.trim(), amount:Number(form.amount) });
    setForm(empty);
  };
  return <section className={styles.panel}>
    <div className={styles.heading}><div><span className={styles.kicker}>{editingExpense ? 'UPDATE TRANSACTION' : 'NEW TRANSACTION'}</span><h2>{editingExpense ? 'Edit expense' : 'Add an expense'}</h2></div><span className={styles.plus}>{editingExpense ? '✎' : '+'}</span></div>
    <form onSubmit={submit} className={styles.form}>
      <label className={styles.full}>Expense title<input name="title" value={form.title} onChange={update} placeholder="e.g. Grocery shopping" required maxLength="60" /></label>
      <label>Amount (PKR)<div className={styles.amount}><span>Rs.</span><input name="amount" type="number" min="1" step="1" value={form.amount} onChange={update} placeholder="0" required /></div></label>
      <label>Category<select name="category" value={form.category} onChange={update}>{['Food','Transport','Shopping','Bills','Health','Entertainment','Education','Other'].map(item=><option key={item}>{item}</option>)}</select></label>
      <label>Date<input name="date" type="date" value={form.date} onChange={update} required /></label>
      <label className={styles.full}>Description <span className={styles.optional}>· Optional</span><textarea name="description" value={form.description} onChange={update} placeholder="Add a note about this expense..." rows="2" maxLength="180" /></label>
      <div className={styles.actions}>
        {editingExpense && <button type="button" className={styles.cancel} onClick={onCancelEdit}>Cancel</button>}
        <button className={styles.submit} type="submit">{editingExpense ? 'Save changes' : '＋ Add expense'}</button>
      </div>
    </form>
  </section>;
}
