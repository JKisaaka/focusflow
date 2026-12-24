import { useState, useEffect } from 'react'

function Goals() {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('focusflow-goals')
    return saved ? JSON.parse(saved) : []
  })
  const [text, setText] = useState('')

  useEffect(() => {
    localStorage.setItem('focusflow-goals', JSON.stringify(goals))
  }, [goals])

  function addGoal() {
    if (text.trim() === '') return
    setGoals([...goals, { id: Date.now(), text: text.trim(), done: false }])
    setText('')
  }

  function toggleGoal(id) {
    setGoals(goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g)))
  }

  function deleteGoal(id) {
    setGoals(goals.filter((g) => g.id !== id))
  }

  return (
    <div>
      <h2>Goals</h2>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a goal"
      />
      <button onClick={addGoal}>Add</button>
      <ul>
        {goals.map((goal) => (
          <li key={goal.id}>
            <input
              type="checkbox"
              checked={goal.done}
              onChange={() => toggleGoal(goal.id)}
            />
            <span style={{ textDecoration: goal.done ? 'line-through' : 'none' }}>
              {goal.text}
            </span>
            <button onClick={() => deleteGoal(goal.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Goals