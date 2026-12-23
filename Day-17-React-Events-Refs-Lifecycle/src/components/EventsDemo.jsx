import { useState } from 'react'

function EventsDemo() {
  const [clicks, setClicks] = useState(0)
  const [text, setText] = useState('')
  const [submitted, setSubmitted] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(text)
    setText('')
  }

  return (
    <div className="card">
      <h2>Events</h2>
      <button onClick={() => setClicks(clicks + 1)}>onClick ({clicks})</button>
      <form onSubmit={handleSubmit}>
        <input placeholder="Type your name" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">onSubmit</button>
      </form>
      <p>onChange value: {text}</p>
      {submitted && <p>Submitted: {submitted}</p>}
    </div>
  )
}

export default EventsDemo
