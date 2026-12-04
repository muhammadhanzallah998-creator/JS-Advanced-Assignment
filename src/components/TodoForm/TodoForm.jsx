import styles from "./TodoForm.module.css";

function TodoForm() {
  return (
    <section className={styles.formCard}>
      <h3>Create New Task</h3>
      <p className={styles.subtitle}>
        Add a new task to your daily list.
      </p>

      <form>
        <div className={styles.field}>
          <label>Task Title</label>
          <input
            type="text"
            placeholder="Enter task title..."
          />
        </div>

        <div className={styles.field}>
          <label>Description</label>
          <textarea
            placeholder="Write task description..."
            rows="3"
          />
        </div>

        <div className={styles.bottom}>
          <div className={styles.field}>
            <label>Priority</label>
            <select defaultValue="Medium">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <button type="button" className={styles.addBtn}>
            + Add Task
          </button>
        </div>
      </form>
    </section>
  );
}

export default TodoForm;