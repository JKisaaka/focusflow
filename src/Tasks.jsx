import { useState, useEffect } from 'react'

function Tasks() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('focusflow-tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [name, setName] = useState('')
  const [minutes, setMinutes] = useState('')

  useEffect(() => {
    localStorage.setItem('focusflow-tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask() {
    const mins = Number(minutes)
    if (name.trim() === '' || !mins || mins <= 0) return
    setTasks([
      ...tasks,
      { id: Date.now(), name: name.trim(), minutes: mins, date: new Date().toISOString() },
    ])
    setName('')
    setMinutes('')
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const totalMinutes = tasks.reduce((sum, t) => sum + t.minutes, 0)

  return (
    <div>
      <h2>Tasks</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="What did you work on?"
      />
      <input
        type="number"
        value={minutes}
        onChange={(e) => setMinutes(e.target.value)}
        placeholder="Minutes"
      />
      <button onClick={addTask}>Log</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.name}: {task.minutes} min
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <p>Total: {totalMinutes} min</p>
    </div>
  )
}

export default Tasks