import client, { errorMessage } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLoad } from '../hooks/useLoad.js'

function StudentView({ studentId }) {
  const { data, error, loading } = useLoad(`/students/${studentId}/report`)

  if (loading) return <p>Loading...</p>
  if (error) return <p className="error card">{error}</p>

  return (
    <>
      <div className="card">
        <h2>{data.student.studentName}</h2>
        <p>{data.student.department} | {data.student.email}</p>
      </div>
      <h3>My marks</h3>
      <table>
        <thead>
          <tr><th>Course</th><th>Score</th></tr>
        </thead>
        <tbody>
          {data.marks.map((m, i) => (
            <tr key={i}><td>{m.course}</td><td>{m.score}</td></tr>
          ))}
        </tbody>
      </table>
      {data.marks.length === 0 && <p>No marks entered yet.</p>}
    </>
  )
}

function StaffView({ isAdmin }) {
  const students = useLoad('/students')
  const notices = useLoad('/marks/notifications')

  async function remove(student) {
    if (!window.confirm(`Delete ${student.studentName}?`)) return
    try {
      await client.delete(`/students/${student.id}`)
      students.reload()
    } catch (e) {
      students.setError(errorMessage(e))
    }
  }

  return (
    <>
      <h3>Students</h3>
      {students.loading && <p>Loading...</p>}
      {students.error && <p className="error">{students.error}</p>}
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th>{isAdmin && <th></th>}</tr>
        </thead>
        <tbody>
          {students.data?.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.studentName}</td>
              <td>{s.department}</td>
              <td>{s.email}</td>
              {isAdmin && <td><button className="secondary" onClick={() => remove(s)}>Delete</button></td>}
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Notifications</h3>
      {notices.error && <p className="error">{notices.error}</p>}
      <ul>
        {notices.data?.map((n) => <li key={n.id}>{n.message}</li>)}
      </ul>
    </>
  )
}

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <>
      <h1>Dashboard</h1>
      {user.role === 'STUDENT' ? <StudentView studentId={user.studentId} /> : <StaffView isAdmin={user.role === 'ADMIN'} />}
    </>
  )
}
