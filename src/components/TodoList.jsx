
import TodoItem from "./TodoItem";

function TodoList({ tasks, toggleTask, deleteTask, editTask }) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p className="empty-message">
          Aucune tâche disponible.
        </p>
      ) : (
        tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;
