import { createContext, useContext, useEffect, useState } from 'react'
import client from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)

  // after a page reload, ask the server who the cookie belongs to
  useEffect(() => {
    client
      .get('/auth/me')
      .then((r) => setUser(r.data))
      .catch(() => setUser(null))
      .finally(() => setChecking(false))
  }, [])

  async function login(username, password) {
    const { data } = await client.post('/auth/login', { username, password })
    setUser({ username: data.username, role: data.role, studentId: data.studentId })
  }

  async function logout() {
    await client.post('/auth/logout')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, checking, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
