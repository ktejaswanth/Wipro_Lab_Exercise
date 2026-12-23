import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import StudentManager from './components/StudentManager.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { useStudents } from './hooks/useStudents.js'

function App() {
  const store = useStudents()

  return (
    <BrowserRouter>
      <header>
        <nav>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/students">Students</NavLink>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard {...store} />} />
          <Route
            path="/students"
            element={
              <>
                <h1>Students</h1>
                <StudentManager {...store} />
              </>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
