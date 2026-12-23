import { useNavigate, useParams } from 'react-router-dom'
import { students } from '../data/students.js'

export default function StudentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const index = students.findIndex((s) => s.id === Number(id))

  if (index === -1) return <p>No student with id {id}.</p>

  const student = students[index]
  const next = students[(index + 1) % students.length]

  return (
    <div className="card">
      <h2>{student.name}</h2>
      <p>ID: {student.id}</p>
      <p>Department: {student.department}</p>
      <p>Marks: {student.marks}</p>
      <button className="secondary" onClick={() => navigate(-1)}>
        Back
      </button>
      <button onClick={() => navigate(`/students/${next.id}`)}>Next student</button>
    </div>
  )
}
