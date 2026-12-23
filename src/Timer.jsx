import { useState, useEffect } from 'react'

function Timer() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return

    if (secondsLeft === 0) {
      setRunning(false)
      return
    }

    const id = setInterval(() => {
      setSecondsLeft((s) => s - 1)
    }, 1000)

    return () => clearInterval(id)
  }, [running, secondsLeft])

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  return (
    <div>
      <h2>{minutes}:{seconds}</h2>
      <button onClick={() => setRunning(!running)}>
        {running ? 'Pause' : 'Start'}
      </button>
      <button onClick={() => { setRunning(false); setSecondsLeft(25 * 60) }}>
        Reset
      </button>
    </div>
  )
}

export default Timer