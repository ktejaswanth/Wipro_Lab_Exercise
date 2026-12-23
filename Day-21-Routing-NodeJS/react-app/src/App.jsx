import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import StudentsLayout from './pages/StudentsLayout.jsx'
import StudentDetail from './pages/StudentDetail.jsx'

function App() {
  return (
    <BrowserRouter>
      <header>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/students">Students</Link>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<h1>Home</h1>} />
          <Route path="/students" element={<StudentsLayout />}>
            <Route index element={<p>Select a student.</p>} />
            <Route path=":id" element={<StudentDetail />} />
          </Route>
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
