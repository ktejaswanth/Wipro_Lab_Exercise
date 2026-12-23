function SubmittedDetails({ student }) {
  return (
    <div className="card">
      <h3>Submitted details</h3>
      <p>Name: {student.name}</p>
      <p>Roll number: {student.rollNumber}</p>
      <p>Email: {student.email}</p>
      <p>Department: {student.department}</p>
      <p>Gender: {student.gender}</p>
    </div>
  )
}

export default SubmittedDetails
