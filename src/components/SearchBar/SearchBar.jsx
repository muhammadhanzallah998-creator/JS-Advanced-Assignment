import styles from './SearchBar.module.css';

export default function SearchBar({ search, setSearch, category, setCategory }) {
  return <div className={styles.controls}>
    <div className={styles.search}><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search expenses..." aria-label="Search expenses" />{search && <button onClick={()=>setSearch('')} aria-label="Clear search">×</button>}</div>
    <select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter by category">
      <option value="All">All categories</option>
      {['Food','Transport','Shopping','Bills','Health','Entertainment','Education','Other'].map(item=><option key={item}>{item}</option>)}
    </select>
  </div>;
}
