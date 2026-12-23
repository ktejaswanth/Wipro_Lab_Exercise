import Counter from './components/Counter.jsx'
import MarksCalculator from './components/MarksCalculator.jsx'
import StudentSearch from './components/StudentSearch.jsx'

const students = [
  { studentId: 101, studentName: 'Anil Kumar', department: 'CSE', marks: 82 },
  { studentId: 102, studentName: 'Bhavya Sri', department: 'ECE', marks: 91 },
  { studentId: 103, studentName: 'Charan Teja', department: 'IT', marks: 67 },
]

function App() {
  return (
    <main className="container">
      <h1>Props and State</h1>
      <StudentSearch students={students} />
      <Counter />
      <MarksCalculator />
    </main>
  )
}

export default App
