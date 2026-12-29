
function TodoForm({ newTask, setNewTask, addTask }) {
  return (
    <form className="task-form" onSubmit={addTask}>
      <input
        type="text"
        placeholder="Ajouter une nouvelle tâche..."
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />

      <button type="submit" className="add-btn">
        + Ajouter
      </button>
    </form>
  );
}

export default TodoForm;
