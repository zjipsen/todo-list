import { useEffect, useState } from 'react'
import { createTask, deleteTask, listTasks, setTaskDone, type Task } from './api'
import './App.css'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTitle, setNewTitle] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    listTasks().then(setTasks).catch((e: unknown) => setError(String(e)))
  }, [])

  async function handleAdd(event: React.FormEvent) {
    event.preventDefault()
    const title = newTitle.trim()
    if (!title) {
      return
    }
    try {
      const created = await createTask(title)
      setTasks((current) => [...current, created])
      setNewTitle('')
    } catch (e: unknown) {
      setError(String(e))
    }
  }

  async function handleToggle(task: Task) {
    try {
      const updated = await setTaskDone(task.id, !task.done)
      setTasks((current) => current.map((t) => (t.id === updated.id ? updated : t)))
    } catch (e: unknown) {
      setError(String(e))
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteTask(id)
      setTasks((current) => current.filter((t) => t.id !== id))
    } catch (e: unknown) {
      setError(String(e))
    }
  }

  return (
    <main className="container">
      <h1>Tasks</h1>

      <form className="add-form" onSubmit={handleAdd}>
        <input
          type="text"
          value={newTitle}
          placeholder="What needs doing?"
          onChange={(e) => setNewTitle(e.target.value)}
          aria-label="New task title"
        />
        <button type="submit">Add task</button>
      </form>

      {error && <p className="error">{error}</p>}

      <table className="tasks">
        <thead>
          <tr>
            <th>Done</th>
            <th>Task</th>
            <th>Created</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan={4} className="empty">
                No tasks yet — add one above.
              </td>
            </tr>
          ) : (
            tasks.map((task) => (
              <tr key={task.id} className={task.done ? 'done' : undefined}>
                <td>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => handleToggle(task)}
                    aria-label={`Mark "${task.title}" as ${task.done ? 'not done' : 'done'}`}
                  />
                </td>
                <td>{task.title}</td>
                <td>{new Date(task.created_at).toLocaleString()}</td>
                <td>
                  <button type="button" onClick={() => handleDelete(task.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </main>
  )
}

export default App
