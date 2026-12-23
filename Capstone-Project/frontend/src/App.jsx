import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import Navbar from './components/Navbar.jsx'
import Protected from './components/Protected.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Register from './pages/Register.jsx'
import Courses from './pages/Courses.jsx'
import Marks from './pages/Marks.jsx'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Protected><Dashboard /></Protected>} />
            <Route path="/register" element={<Protected roles={['ADMIN']}><Register /></Protected>} />
            <Route path="/courses" element={<Protected><Courses /></Protected>} />
            <Route path="/marks" element={<Protected roles={['ADMIN', 'FACULTY']}><Marks /></Protected>} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}
