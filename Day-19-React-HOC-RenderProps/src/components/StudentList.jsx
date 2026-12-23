function StudentList({ students }) {
  return (
    <div className="card">
      <h2>Students</h2>
      <ul>
        {students.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default StudentList
