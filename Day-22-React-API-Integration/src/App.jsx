import StudentManager from './components/StudentManager.jsx'
import { useStudents } from './hooks/useStudents.js'

function App() {
  const store = useStudents()

  return (
    <main className="container">
      <h1>Student Management</h1>
      <StudentManager {...store} />
    </main>
  )
}

export default App
