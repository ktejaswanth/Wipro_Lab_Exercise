import { useAuth } from '../context/AuthContext.jsx'

export default function StudentDashboard() {
  const { user } = useAuth()

  return (
    <>
      <h1>Student Dashboard</h1>
      <div className="card">
        <p>Signed in as {user.name}</p>
        <p>Department: CSE</p>
        <p>Attendance: 92%</p>
      </div>
    </>
  )
}
