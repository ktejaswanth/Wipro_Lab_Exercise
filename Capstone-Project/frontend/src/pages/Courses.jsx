import { useState } from 'react'
import client, { errorMessage } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLoad } from '../hooks/useLoad.js'

export default function Courses() {
  const { user } = useAuth()
  const courses = useLoad('/courses')
  const [title, setTitle] = useState('')
  const [credits, setCredits] = useState(3)
  const isAdmin = user.role === 'ADMIN'

  async function run(action) {
    try {
      await action()
      await courses.reload()
    } catch (e) {
      courses.setError(errorMessage(e))
    }
  }

  function add(e) {
    e.preventDefault()
    if (!title.trim()) return
    run(async () => {
      await client.post('/courses', { title, credits: Number(credits) })
      setTitle('')
    })
  }

  return (
    <>
      <h1>Courses</h1>
      {courses.error && <p className="error">{courses.error}</p>}
      {isAdmin && (
        <form className="card" onSubmit={add}>
          <input placeholder="Course title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input type="number" min="1" max="6" aria-label="Credits" value={credits} onChange={(e) => setCredits(e.target.value)} />
          <button type="submit">Add course</button>
        </form>
      )}
      <table>
        <thead>
          <tr><th>Title</th><th>Credits</th>{isAdmin && <th></th>}</tr>
        </thead>
        <tbody>
          {courses.data?.map((c) => (
            <tr key={c.id}>
              <td>{c.title}</td>
              <td>{c.credits}</td>
              {isAdmin && (
                <td>
                  <button className="secondary" onClick={() => run(() => client.delete(`/courses/${c.id}`))}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
