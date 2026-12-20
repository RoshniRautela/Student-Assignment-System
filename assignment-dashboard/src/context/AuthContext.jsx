import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { users } from '../data/seed'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUserId, setCurrentUserId] = useLocalStorage('currentUserId', null)

  const user = users.find((u) => u.id === currentUserId) ?? null
  const login = (id) => setCurrentUserId(id)
  const logout = () => setCurrentUserId(null)

  return (
    <AuthContext.Provider value={{ user, users, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}