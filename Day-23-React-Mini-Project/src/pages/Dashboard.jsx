export default function Dashboard({ students, loading, error }) {
  if (loading) return <p>Loading...</p>
  if (error) return <p className="error card">{error}</p>

  const count = students.length
  const average = count ? (students.reduce((sum, s) => sum + s.marks, 0) / count).toFixed(1) : 0
  const passed = students.filter((s) => s.marks >= 40).length
  const byDepartment = students.reduce((map, s) => ({ ...map, [s.department]: (map[s.department] || 0) + 1 }), {})

  return (
    <>
      <h1>Dashboard</h1>
      <div className="grid">
        <div className="card">Total students<h2>{count}</h2></div>
        <div className="card">Average marks<h2>{average}</h2></div>
        <div className="card">Passed<h2>{passed}</h2></div>
      </div>
      <div className="card">
        <h3>Students per department</h3>
        <ul>
          {Object.entries(byDepartment).map(([name, total]) => (
            <li key={name}>
              {name}: {total}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
