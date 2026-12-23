import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// hiding pages is for convenience only, the services check the role again
function Protected({ roles, children }) {
  const { user, checking } = useAuth()

  if (checking) return <p>Loading...</p>
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <p className="error">You do not have access to this page.</p>
  return children
}

export default Protected
