import Timer from './Timer'
import Goals from './Goals'
import Tasks from './Tasks'

function App() {
  return (
    <div>
      <h1>FocusFlow</h1>
      <p>Track your tasks, goals and focus time.</p>
      <Timer />
      <Goals />
      <Tasks />
    </div>
  )
}

export default App