import { useRef, useState } from 'react'
import TodoItem from './TodoItem.jsx'
import './TodoApp.css'

function TodoApp() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [error, setError] = useState('')
  const nextId = useRef(0)
  const completedCount = tasks.filter((task) => task.completed).length

  function addTask(event) {
    event.preventDefault()
    const title = newTask.trim()

    if (!title) {
      setError('Escribe una tarea antes de añadirla.')
      return
    }

    const id = nextId.current++
    setTasks((current) => [...current, { id, title, completed: false }])
    setNewTask('')
    setError('')
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => (
      task.id === id ? { ...task, completed: !task.completed } : task
    )))
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <section className="todo-app" aria-labelledby="todo-title">
      <div className="intro">
        <p className="eyebrow">Organiza tu día</p>
        <h1 id="todo-title">Mis tareas</h1>
        <p>Añade tareas y sigue tus avances.</p>
      </div>

      <form className="todo-form" onSubmit={addTask} noValidate>
        <label htmlFor="new-task">Nueva tarea</label>
        <div className="todo-form-controls">
          <input
            id="new-task"
            value={newTask}
            onChange={(event) => {
              setNewTask(event.target.value)
              if (error) setError('')
            }}
            placeholder="¿Qué tienes pendiente?"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'todo-error' : undefined}
          />
          <button type="submit">Añadir tarea</button>
        </div>
        {error && <p id="todo-error" className="todo-error" role="alert">{error}</p>}
      </form>

      <p className="todo-count" aria-live="polite">
        Pendientes: {tasks.length - completedCount} · Completadas: {completedCount}
      </p>

      {tasks.length === 0 ? (
        <p className="empty-state">Todavía no hay tareas. Añade una para empezar.</p>
      ) : (
        <ul className="todo-list">
          {tasks.map((task) => (
            <TodoItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default TodoApp
