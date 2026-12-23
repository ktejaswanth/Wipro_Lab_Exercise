function StudentTable({ students, onEdit, onDelete }) {
  if (students.length === 0) return <p>No students found.</p>

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Department</th>
          <th>Email</th>
          <th>Marks</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.studentId}>
            <td>{s.studentId}</td>
            <td>{s.studentName}</td>
            <td>{s.department}</td>
            <td>{s.email}</td>
            <td>{s.marks}</td>
            <td>
              <button onClick={() => onEdit(s)}>Edit</button>
              <button className="secondary" onClick={() => onDelete(s)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default StudentTable
