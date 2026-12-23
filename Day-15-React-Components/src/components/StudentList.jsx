import StudentCard from './StudentCard.jsx'

function StudentList({ students, onSelect }) {
  return (
    <section>
      <h2>Students</h2>
      <div className="grid">
        {students.map((student) => (
          <StudentCard key={student.id} student={student}>
            <button onClick={() => onSelect(student)}>View details</button>
          </StudentCard>
        ))}
      </div>
    </section>
  )
}

export default StudentList
