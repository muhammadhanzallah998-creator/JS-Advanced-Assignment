import Header from "../../components/Header/Header";
import TodoForm from "../../components/TodoForm/TodoForm";
import SearchBar from "../../components/SearchBar/SearchBar";
import FilterButtons from "../../components/FilterButtons/FilterButtons";
import TodoCard from "../../components/TodoCard/TodoCard";
import Stats from "../../components/Stats/Stats";

import styles from "./Home.module.css";

function Home() {
  const todos = [
    {
      id: 1,
      title: "Complete React Assignment",
      description: "Finish the Todo App frontend project.",
      priority: "High",
      completed: false,
    },
    {
      id: 2,
      title: "Design Portfolio Website",
      description: "Create a modern and responsive portfolio.",
      priority: "Medium",
      completed: false,
    },
    {
      id: 3,
      title: "Read JavaScript Documentation",
      description: "Learn more about ES6 and modern JavaScript.",
      priority: "Low",
      completed: true,
    },
    {
      id: 4,
      title: "Submit University Project",
      description: "Prepare and submit the final assignment.",
      priority: "High",
      completed: true,
    },
  ];

  return (
    <main className={styles.container}>
      <Header />

      <div className={styles.welcome}>
        <h1>My Dashboard</h1>
        <p>Manage your tasks and stay productive.</p>
      </div>

      <Stats />

      <TodoForm />

      <div className={styles.taskSection}>
        <div className={styles.sectionHeading}>
          <h2>My Tasks</h2>
          <span>{todos.length} Tasks</span>
        </div>

        <SearchBar />

        <FilterButtons />

        <div className={styles.todoList}>
          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              title={todo.title}
              description={todo.description}
              priority={todo.priority}
              completed={todo.completed}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Home;