import { Navigate } from 'react-router-dom'
import LoginForm from '../components/LoginForm.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { user, login } = useAuth()
  if (user) return <Navigate to="/" replace />
  return <LoginForm onLogin={login} />
}
