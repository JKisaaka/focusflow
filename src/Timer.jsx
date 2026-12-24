import { useState, useEffect } from 'react'

const FOCUS_SECONDS = 25 * 60
const BREAK_SECONDS = 5 * 60

function Timer() {
  const [mode, setMode] = useState('focus')
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return

    if (secondsLeft === 0) {
      const next = mode === 'focus' ? 'break' : 'focus'
      setMode(next)
      setSecondsLeft(next === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS)
      setRunning(false)
      return
    }

    const id = setInterval(() => {
      setSecondsLeft((s) => s - 1)
    }, 1000)

    return () => clearInterval(id)
  }, [running, secondsLeft, mode])

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  return (
    <div>
      <h2>{mode === 'focus' ? 'Focus' : 'Break'}</h2>
      <h2>{minutes}:{seconds}</h2>
      <button onClick={() => setRunning(!running)}>
        {running ? 'Pause' : 'Start'}
      </button>
      <button
        onClick={() => {
          setRunning(false)
          setSecondsLeft(mode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS)
        }}
      >
        Reset
      </button>
    </div>
  )
}

export default Timer