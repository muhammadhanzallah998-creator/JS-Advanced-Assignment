import { useEffect, useMemo, useState } from 'react';
import Header from '../../components/Header/Header.jsx';
import Summary from '../../components/Summary/Summary.jsx';
import ExpenseForm from '../../components/ExpenseForm/ExpenseForm.jsx';
import SearchBar from '../../components/SearchBar/SearchBar.jsx';
import ExpenseCard from '../../components/ExpenseCard/ExpenseCard.jsx';
import styles from './Home.module.css';

const STORAGE_KEY = 'pennywise-expenses';
const starterExpenses = [
  { id:1,title:'Weekly groceries',amount:4850,category:'Food',date:new Date().toISOString().slice(0,10),description:'Fresh groceries and household items' },
  { id:2,title:'Ride to office',amount:650,category:'Transport',date:new Date().toISOString().slice(0,10),description:'Morning commute' },
  { id:3,title:'Coffee with friends',amount:1200,category:'Food',date:new Date().toISOString().slice(0,10),description:'Weekend catch-up' },
];

export default function Home() {
  const [expenses,setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === null ? starterExpenses : JSON.parse(saved);
    } catch { return []; }
  });
  const [search,setSearch] = useState('');
  const [category,setCategory] = useState('All');
  const [editingExpense,setEditingExpense] = useState(null);

  useEffect(() => { localStorage.setItem(STORAGE_KEY,JSON.stringify(expenses)); },[expenses]);

  const visibleExpenses = useMemo(() => expenses
    .filter(item => item.title.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase()))
    .filter(item => category === 'All' || item.category === category)
    .sort((a,b)=>b.date.localeCompare(a.date)),[expenses,search,category]);

  const saveExpense = data => {
    if (editingExpense) {
      setExpenses(old=>old.map(item=>item.id===editingExpense.id?{...data,id:editingExpense.id}:item));
      setEditingExpense(null);
    } else {
      setExpenses(old=>[{...data,id:Date.now()},...old]);
    }
  };
  const deleteExpense = id => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setExpenses(old=>old.filter(item=>item.id!==id));
      if (editingExpense?.id===id) setEditingExpense(null);
    }
  };

  return <>
    <Header />
    <main className={styles.main}>
      <div className={styles.intro}><div><span className={styles.eyebrow}>OVERVIEW</span><h2>Good money habits start here.</h2><p>Keep an eye on your spending and stay in control.</p></div><div className={styles.date}>{new Date().toLocaleDateString('en-PK',{weekday:'long',day:'numeric',month:'long'})}</div></div>
      <Summary expenses={expenses} />
      <div className={styles.layout}>
        <div className={styles.left}>
          <div className={styles.sectionTitle}><div><h2>Recent expenses</h2><p>Your spending activity in one place</p></div><span>{visibleExpenses.length} RECORDS</span></div>
          <SearchBar search={search} setSearch={setSearch} category={category} setCategory={setCategory} />
          <div className={styles.list}>
            {visibleExpenses.length ? visibleExpenses.map(item=><ExpenseCard key={item.id} expense={item} onEdit={setEditingExpense} onDelete={deleteExpense}/>) :
              <div className={styles.empty}><div>⌕</div><h3>No expenses found</h3><p>Try another search or add a new expense.</p></div>}
          </div>
        </div>
        <div className={styles.right}><ExpenseForm onSave={saveExpense} editingExpense={editingExpense} onCancelEdit={()=>setEditingExpense(null)}/><div className={styles.tip}><span>✦</span><div><strong>A little tip</strong><p>Tracking small purchases can make a big difference to your monthly budget.</p></div></div></div>
      </div>
      <footer className={styles.footer}>Made for mindful spending <span>·</span> Your data stays on this device</footer>
    </main>
  </>;
}
