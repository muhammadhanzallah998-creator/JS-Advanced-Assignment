import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header/Header'
import Summary from './components/Summary/Summary'
import TransactionForm from './components/TransactionForm/TransactionForm'
import TransactionList from './components/TransactionList/TransactionList'
import styles from './App.module.css'

const STORAGE_KEY = 'pennywise-transactions-v2'
const initialTransactions = [
  { id: 1, type: 'income', title: 'Monthly Salary', category: 'Salary', amount: 85000, date: new Date().toISOString().slice(0, 10), note: 'Monthly salary' },
  { id: 2, type: 'expense', title: 'Groceries', category: 'Food', amount: 6500, date: new Date().toISOString().slice(0, 10), note: 'Monthly groceries' },
  { id: 3, type: 'income', title: 'Freelance Project', category: 'Freelance', amount: 12000, date: new Date().toISOString().slice(0, 10), note: 'Website project' },
]

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : initialTransactions
    } catch { return initialTransactions }
  })
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  const totals = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
    return { income, expense, balance: income - expense, count: transactions.length }
  }, [transactions])

  const filtered = transactions
    .filter(t => typeFilter === 'all' || t.type === typeFilter)
    .filter(t => `${t.title} ${t.category} ${t.note || ''}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => new Date(b.date) - new Date(a.date) || b.id - a.id)

  function saveTransaction(data) {
    if (editing) {
      setTransactions(prev => prev.map(t => t.id === editing.id ? { ...data, id: editing.id } : t))
      setEditing(null)
    } else {
      setTransactions(prev => [{ ...data, id: Date.now() }, ...prev])
    }
  }

  function deleteTransaction(id) {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(prev => prev.filter(t => t.id !== id))
      if (editing?.id === id) setEditing(null)
    }
  }

  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <div className={styles.intro}>
          <div><p className={styles.eyebrow}>YOUR MONEY, MADE SIMPLE</p><h1>Dashboard</h1><p className={styles.subtitle}>Track your income, expenses, and balance in one place.</p></div>
          <span className={styles.date}>{new Date().toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
        <Summary totals={totals} />
        <section className={styles.content}>
          <div className={styles.formColumn}>
            <TransactionForm onSave={saveTransaction} editing={editing} onCancel={() => setEditing(null)} />
          </div>
          <div className={styles.listColumn}>
            <TransactionList transactions={filtered} onEdit={setEditing} onDelete={deleteTransaction}
              query={query} setQuery={setQuery} typeFilter={typeFilter} setTypeFilter={setTypeFilter} />
          </div>
        </section>
        <p className={styles.footer}>Your transactions are saved privately in this browser.</p>
      </main>
    </div>
  )
}
