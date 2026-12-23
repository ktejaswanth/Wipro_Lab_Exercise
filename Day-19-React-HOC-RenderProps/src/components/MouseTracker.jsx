import { useState } from 'react'

// render props: the component owns the logic, the caller decides what to show
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  return (
    <div
      className="card"
      data-testid="tracker"
      style={{ minHeight: 100 }}
      onMouseMove={(e) => setPosition({ x: e.clientX, y: e.clientY })}
    >
      {render(position)}
    </div>
  )
}

export default MouseTracker
