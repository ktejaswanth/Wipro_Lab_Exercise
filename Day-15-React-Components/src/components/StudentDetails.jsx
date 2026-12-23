function StudentDetails({ student }) {
  if (!student) {
    return <p>Select a student to see the details.</p>
  }

  return (
    <div className="card">
      <h2>Student details</h2>
      <p>ID: {student.id}</p>
      <p>Name: {student.name}</p>
      <p>Department: {student.department}</p>
      <p>Marks: {student.marks}</p>
    </div>
  )
}

export default StudentDetails
