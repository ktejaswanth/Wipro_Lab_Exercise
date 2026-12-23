function Welcome() {
  const student = {
    id: 101,
    name: 'Anil Kumar',
    department: 'Computer Science',
    year: 3,
  }

  return (
    <div className="card">
      <h2>Welcome, {student.name}!</h2>
      <p>Student ID: {student.id}</p>
      <p>Department: {student.department}</p>
      <p>Year: {student.year}</p>
    </div>
  )
}

export default Welcome
