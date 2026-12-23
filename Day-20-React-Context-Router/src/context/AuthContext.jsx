import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

// Demo login only: there is no server, any name with the password "student123" is accepted
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  function login(name, password) {
    if (!name.trim() || password !== 'student123') return false
    setUser({ name: name.trim() })
    return true
  }

  const logout = () => setUser(null)

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
