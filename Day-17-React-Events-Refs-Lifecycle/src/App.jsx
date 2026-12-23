import { useState } from 'react'
import EventsDemo from './components/EventsDemo.jsx'
import RefsDemo from './components/RefsDemo.jsx'
import ClassTimer from './components/ClassTimer.jsx'
import HookTimer from './components/HookTimer.jsx'

function App() {
  const [showTimers, setShowTimers] = useState(true)

  return (
    <main className="container">
      <h1>Events, Refs and Lifecycle</h1>
      <EventsDemo />
      <RefsDemo />
      <div className="card">
        <h2>Lifecycle (open the browser console)</h2>
        <button onClick={() => setShowTimers(!showTimers)}>{showTimers ? 'Unmount' : 'Mount'} timers</button>
        {showTimers && (
          <>
            <ClassTimer />
            <HookTimer />
          </>
        )}
      </div>
    </main>
  )
}

export default App
