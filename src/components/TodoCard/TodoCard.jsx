import styles from "./TodoCard.module.css";

function TodoCard({ title, description, priority, completed }) {
  return (
    <div className={styles.card}>
      <div className={styles.taskContent}>
        <div className={styles.taskHeading}>
          <span
            className={`${styles.check} ${
              completed ? styles.checked : ""
            }`}
          >
            {completed ? "✓" : ""}
          </span>

          <h3 className={completed ? styles.done : ""}>
            {title}
          </h3>
        </div>

        <p className={styles.description}>
          {description}
        </p>

        <div className={styles.meta}>
          <span
            className={`${styles.priority} ${
              styles[priority.toLowerCase()]
            }`}
          >
            {priority} Priority
          </span>

          <span className={styles.status}>
            {completed ? "Completed" : "In Progress"}
          </span>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.edit}>Edit</button>
        <button className={styles.delete}>Delete</button>
        <button className={styles.complete}>
          {completed ? "Done" : "Complete"}
        </button>
      </div>
    </div>
  );
}

export default TodoCard;