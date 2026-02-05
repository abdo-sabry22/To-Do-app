function TodoItem({ todo, toggleComplete, deleteTodo }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="checkbox-container">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />
        <span className="checkmark"></span>
      </label>
      <span className="todo-text" onClick={() => toggleComplete(todo.id)}>
        {todo.title}
      </span>
      <button
        className="delete-btn"
        onClick={() => deleteTodo(todo.id)}
        aria-label="Delete task"
      >
        &times;
      </button>
    </div>
  );
}

export default TodoItem;
