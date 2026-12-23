import { useRef, useState } from 'react'

function RefsDemo() {
  const inputRef = useRef(null)
  const boxRef = useRef(null)
  const [message, setMessage] = useState('')

  return (
    <div className="card">
      <h2>Refs</h2>
      <input ref={inputRef} placeholder="Roll number" />
      <button onClick={() => inputRef.current.focus()}>Focus input</button>
      <button onClick={() => setMessage(`Value read: ${inputRef.current.value}`)}>Read value</button>
      <button
        onClick={() => {
          boxRef.current.style.background = '#fef3c7'
          setMessage(`Box width: ${boxRef.current.offsetWidth}px`)
        }}
      >
        Access DOM element
      </button>
      <div ref={boxRef} className="card">
        This box is changed through a ref.
      </div>
      <p>{message}</p>
    </div>
  )
}

export default RefsDemo
