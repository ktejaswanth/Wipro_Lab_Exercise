import { useState } from 'react'
import StudentForm from './StudentForm.jsx'
import StudentTable from './StudentTable.jsx'

function StudentManager({ students, loading, error, add, update, remove }) {
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')

  const text = query.trim().toLowerCase()
  const visible = students.filter((s) =>
    `${s.studentName} ${s.department} ${s.email}`.toLowerCase().includes(text),
  )

  async function save(student) {
    if (!editing) return add(student)
    const ok = await update(editing.studentId, student)
    if (ok) setEditing(null)
    return ok
  }

  return (
    <>
      {error && <p className="error card">{error}</p>}
      <StudentForm
        key={editing?.studentId || 'new'}
        initial={editing}
        onSave={save}
        onCancel={editing ? () => setEditing(null) : null}
      />
      <input placeholder="Search by name, department or email" value={query} onChange={(e) => setQuery(e.target.value)} />
      {loading ? (
        <p>Loading students...</p>
      ) : (
        <StudentTable
          students={visible}
          onEdit={setEditing}
          onDelete={(s) => window.confirm(`Delete ${s.studentName}?`) && remove(s.studentId)}
        />
      )}
    </>
  )
}

export default StudentManager
