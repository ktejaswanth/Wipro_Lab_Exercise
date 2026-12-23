import { useState } from 'react'
import StudentCard from './StudentCard.jsx'

function StudentSearch({ students }) {
  const [query, setQuery] = useState('')

  const text = query.trim().toLowerCase()
  const matches = students.filter(
    (s) => s.studentName.toLowerCase().includes(text) || s.department.toLowerCase().includes(text),
  )

  return (
    <div>
      <h2>Search students</h2>
      <input placeholder="Name or department" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="grid">
        {matches.map((s) => (
          <StudentCard key={s.studentId} {...s} />
        ))}
      </div>
      {matches.length === 0 && <p>No students found.</p>}
    </div>
  )
}

export default StudentSearch
