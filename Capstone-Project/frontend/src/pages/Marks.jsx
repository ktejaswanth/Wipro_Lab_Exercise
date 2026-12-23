import { useState } from 'react'
import client, { errorMessage } from '../api/client.js'
import { useLoad } from '../hooks/useLoad.js'

export default function Marks() {
  const marks = useLoad('/marks')
  const students = useLoad('/students')
  const courses = useLoad('/courses')
  const [form, setForm] = useState({ studentId: '', courseId: '', score: '' })

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const studentName = (id) => students.data?.find((s) => s.id === id)?.studentName ?? `#${id}`
  const courseTitle = (id) => courses.data?.find((c) => c.id === id)?.title ?? `#${id}`

  async function add(e) {
    e.preventDefault()
    try {
      await client.post('/marks', {
        studentId: Number(form.studentId),
        courseId: Number(form.courseId),
        score: Number(form.score),
      })
      setForm({ studentId: '', courseId: '', score: '' })
      await marks.reload()
    } catch (err) {
      marks.setError(errorMessage(err))
    }
  }

  return (
    <>
      <h1>Marks</h1>
      {marks.error && <p className="error">{marks.error}</p>}
      <form className="card" onSubmit={add}>
        <select name="studentId" aria-label="Student" value={form.studentId} onChange={change} required>
          <option value="">Student</option>
          {students.data?.map((s) => <option key={s.id} value={s.id}>{s.studentName}</option>)}
        </select>
        <select name="courseId" aria-label="Course" value={form.courseId} onChange={change} required>
          <option value="">Course</option>
          {courses.data?.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
        <input name="score" type="number" min="0" max="100" placeholder="Score" value={form.score} onChange={change} required />
        <button type="submit">Add marks</button>
      </form>
      <table>
        <thead>
          <tr><th>Student</th><th>Course</th><th>Score</th></tr>
        </thead>
        <tbody>
          {marks.data?.map((m) => (
            <tr key={m.id}>
              <td>{studentName(m.studentId)}</td>
              <td>{courseTitle(m.courseId)}</td>
              <td>{m.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
