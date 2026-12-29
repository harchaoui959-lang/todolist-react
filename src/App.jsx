

import { useState, useEffect } from "react";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import "./App.css";

function App() {

  // 1. Tasks State
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("myTasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // 2. New Task State
  const [newTask, setNewTask] = useState("");

  // 3. Filter State
  const [filter, setFilter] = useState("all");

  // 4. Save Tasks in LocalStorage
  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);

  // 5. Add Task
  const addTask = (e) => {
    e.preventDefault();

    if (newTask.trim() === "") return;

    const task = {
      id: Date.now(),
      title: newTask.trim(),
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, task]);

    setNewTask("");
  };

  // 6. Delete Task
  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  // 7. Complete Task
  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // 8. Edit Task
  const editTask = (id) => {
    const task = tasks.find((task) => task.id === id);

    const updatedTitle = prompt(
      "Modifier la tâche :",
      task.title
    );

    if (updatedTitle && updatedTitle.trim() !== "") {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id
            ? { ...task, title: updatedTitle.trim() }
            : task
        )
      );
    }
  };

  // 9. Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  // 10. Count Completed Tasks
  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  // 11. Interface
  return (
    <div className="app">

      <div className="todo-container">

        {/* Header */}
        <Header />

        <main className="content">

          {/* Form */}
          <TodoForm
            newTask={newTask}
            setNewTask={setNewTask}
            addTask={addTask}
          />

          {/* Filters */}
          <div className="filters">

            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
            >
              Toutes ({tasks.length})
            </button>

            <button
              className={filter === "active" ? "active" : ""}
              onClick={() => setFilter("active")}
            >
              Actives ({tasks.length - completedCount})
            </button>

            <button
              className={filter === "completed" ? "active" : ""}
              onClick={() => setFilter("completed")}
            >
              Terminées ({completedCount})
            </button>

          </div>

          {/* Todo List */}
          <TodoList
            tasks={filteredTasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />

          {/* Footer */}
          <footer className="footer">

            <p>
              ✓ {completedCount} tâches terminées sur {tasks.length}
            </p>

            <button
              className="clear-btn"
              onClick={() => setTasks([])}
            >
              🗑 Tout supprimer
            </button>

          </footer>

        </main>

      </div>

    </div>
  );
}

export default App;
