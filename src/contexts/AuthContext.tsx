import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User } from '@/types'

interface AuthCtx {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (token: string, user: User) => void
  logout: () => void
}

const AuthContext = createContext<AuthCtx | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const s = localStorage.getItem('serendib_user')
    return s ? JSON.parse(s) : null
  })
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem('serendib_token')
  )

  const login = (newToken: string, newUser: User) => {
    localStorage.setItem('serendib_token', newToken)
    localStorage.setItem('serendib_user', JSON.stringify(newUser))
    setToken(newToken)
    setUser(newUser)
  }

  const logout = () => {
    localStorage.removeItem('serendib_token')
    localStorage.removeItem('serendib_user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}