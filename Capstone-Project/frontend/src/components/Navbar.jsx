import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) return <header>Student Portal</header>

  return (
    <header>
      <nav>
        <NavLink to="/">Dashboard</NavLink>
        {user.role === 'ADMIN' && <NavLink to="/register">Register student</NavLink>}
        <NavLink to="/courses">Courses</NavLink>
        {user.role !== 'STUDENT' && <NavLink to="/marks">Marks</NavLink>}
        <button
          className="secondary"
          onClick={async () => {
            await logout()
            navigate('/login')
          }}
        >
          Logout {user.username} ({user.role})
        </button>
      </nav>
    </header>
  )
}

export default Navbar
