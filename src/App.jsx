import './App.css'
import Timer from './Timer'
import Goals from './Goals'
import Tasks from './Tasks'

function App() {
  return (
    <div className="app">
      <h1>FocusFlow</h1>
      <p className="subtitle">Track your tasks, goals and focus time.</p>
      <section className="card">
        <Timer />
      </section>
      <section className="card">
        <Goals />
      </section>
      <section className="card">
        <Tasks />
      </section>
    </div>
  )
}

export default App