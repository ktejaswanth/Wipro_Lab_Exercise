import { useEffect, useState } from 'react'

function HookTimer() {
  const [seconds, setSeconds] = useState(0)

  // componentDidMount + componentWillUnmount
  useEffect(() => {
    console.log('hook: mounted')
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => {
      console.log('hook: unmounted')
      clearInterval(timer)
    }
  }, [])

  // componentDidUpdate
  useEffect(() => {
    if (seconds > 0) console.log('hook: updated', seconds)
  }, [seconds])

  return <p>useEffect timer: {seconds}s</p>
}

export default HookTimer
