function StudentCard({ student, children }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>{student.department}</p>
      {children}
    </div>
  )
}

export default StudentCard
