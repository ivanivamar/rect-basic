function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <label className={task.completed ? 'todo-title todo-title--completed' : 'todo-title'}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span>{task.title}</span>
      </label>
      <button
        type="button"
        className="todo-delete"
        onClick={() => onDelete(task.id)}
        aria-label={`Eliminar ${task.title}`}
      >
        Eliminar
      </button>
    </li>
  )
}

export default TodoItem
