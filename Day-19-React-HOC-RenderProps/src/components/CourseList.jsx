function CourseList({ courses }) {
  return (
    <div className="card">
      <h2>Courses</h2>
      <ul>
        {courses.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default CourseList
