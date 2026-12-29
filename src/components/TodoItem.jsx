
function TodoItem({ task, toggleTask, deleteTask, editTask }) {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <span className={task.completed ? "task-done" : ""}>
        {task.title}
      </span>

      <div className="task-actions">
        <span className={task.completed ? "status completed" : "status pending"}>
          {task.completed ? "✓ Terminée" : "◷ En cours"}
        </span>

        <button
          className="edit-btn"
          onClick={() => editTask(task.id)}
          type="button"
        >
          ✎
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
          type="button"
        >
          🗑
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
