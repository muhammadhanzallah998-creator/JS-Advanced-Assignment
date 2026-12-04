import styles from "./SearchBar.module.css";

function SearchBar() {
  return (
    <div className={styles.searchBox}>
      <span>⌕</span>
      <input
        type="search"
        placeholder="Search your tasks..."
      />
    </div>
  );
}

export default SearchBar;