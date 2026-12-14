function TodoItem({ todo, onToggleComplete, onDeleteTodo }) {
  //! ---- Rendu ----
  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <span>{todo.text}</span>
      <div className="actions">
        <button
          type="button"
          className="btn-complete"
          onClick={() => onToggleComplete(todo.id)}
        >
          {todo.completed ? "Annuler" : "Terminer"}
        </button>
        <button
          type="button"
          className="btn-delete"
          onClick={() => onDeleteTodo(todo.id)}
        >
          Supprimer
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
