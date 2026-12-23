import withLogger from './hoc/withLogger.jsx'
import StudentList from './components/StudentList.jsx'
import CourseList from './components/CourseList.jsx'
import MouseTracker from './components/MouseTracker.jsx'

const LoggedStudentList = withLogger(StudentList)
const LoggedCourseList = withLogger(CourseList)

function App() {
  return (
    <main className="container">
      <h1>HOC and Render Props</h1>
      <LoggedStudentList students={['Anil Kumar', 'Bhavya Sri', 'Charan Teja']} />
      <LoggedCourseList courses={['Java Programming', 'Database Systems', 'Web Technologies']} />
      <MouseTracker
        render={({ x, y }) => (
          <p>
            Mouse position: {x}, {y}
          </p>
        )}
      />
    </main>
  )
}

export default App
