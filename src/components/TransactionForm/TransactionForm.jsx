import { useEffect, useState } from 'react'
import styles from './TransactionForm.module.css'
const blank = { type:'expense', title:'', category:'Food', amount:'', date:new Date().toISOString().slice(0,10), note:'' }
const incomeCategories = ['Salary','Freelance','Business','Investment','Gift','Other']
const expenseCategories = ['Food','Transport','Shopping','Bills','Health','Education','Entertainment','Other']
export default function TransactionForm({ onSave, editing, onCancel }) {
  const [form, setForm] = useState(blank)
  useEffect(() => { setForm(editing ? { ...editing, amount:String(editing.amount) } : blank) }, [editing])
  const categories = form.type === 'income' ? incomeCategories : expenseCategories
  function change(e) { const { name, value } = e.target; setForm(prev => ({ ...prev, [name]:value, ...(name === 'type' ? { category:value === 'income' ? 'Salary' : 'Food' } : {}) })) }
  function submit(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0 || !form.date) return
    onSave({ ...form, title:form.title.trim(), amount:Number(form.amount) })
    if (!editing) setForm(blank)
  }
  return <section className={styles.panel}>
    <div className={styles.heading}><div><h2>{editing ? 'Edit transaction' : 'Add transaction'}</h2><p>Record money coming in or going out.</p></div><span className={styles.plus}>＋</span></div>
    <form onSubmit={submit} className={styles.form}>
      <label>Transaction type</label>
      <div className={styles.typeSwitch}>
        <button type="button" className={`${styles.typeButton} ${form.type === 'income' ? styles.activeIncome : ''}`} onClick={() => setForm(p => ({...p,type:'income',category:'Salary'}))}>↗ Income</button>
        <button type="button" className={`${styles.typeButton} ${form.type === 'expense' ? styles.activeExpense : ''}`} onClick={() => setForm(p => ({...p,type:'expense',category:'Food'}))}>↘ Expense</button>
      </div>
      <label htmlFor="title">Title</label><input id="title" name="title" value={form.title} onChange={change} placeholder={form.type === 'income' ? 'e.g. Monthly salary' : 'e.g. Grocery shopping'} required />
      <label htmlFor="amount">Amount (PKR)</label><input id="amount" name="amount" type="number" min="1" step="1" value={form.amount} onChange={change} placeholder="e.g. 5000" required />
      <label htmlFor="category">Category</label><select id="category" name="category" value={form.category} onChange={change}>{categories.map(c => <option key={c}>{c}</option>)}</select>
      <label htmlFor="date">Date</label><input id="date" name="date" type="date" value={form.date} onChange={change} required />
      <label htmlFor="note">Note <span>(optional)</span></label><textarea id="note" name="note" value={form.note} onChange={change} placeholder="Add a short note..." rows="2" />
      <button className={styles.submit} type="submit">{editing ? 'Save changes' : `Add ${form.type === 'income' ? 'income' : 'expense'}`}</button>
      {editing && <button className={styles.cancel} type="button" onClick={onCancel}>Cancel editing</button>}
    </form>
  </section>
}
