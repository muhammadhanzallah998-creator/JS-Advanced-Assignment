
import styles from "./FilterButtons.module.css";

function FilterButtons() {
  return (
    <div className={styles.filters}>
      <button className={styles.active}>All Tasks</button>
      <button>Active</button>
      <button>Completed</button>
    </div>
  );
}

export default FilterButtons;