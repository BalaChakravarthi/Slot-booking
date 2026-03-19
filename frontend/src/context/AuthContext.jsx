import React, { createContext, useEffect, useMemo, useState } from 'react'
import { setAuthToken } from '../services/api'

export const AuthContext = createContext(null)

const STORAGE_KEY = 'slot-booking-auth'

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      const parsed = stored ? JSON.parse(stored) : { token: null, user: null }

      // Ensure Axios has the token set as early as possible.
      setAuthToken(parsed.token)

      return parsed
    } catch {
      setAuthToken(null)
      return { token: null, user: null }
    }
  })

  useEffect(() => {
    setAuthToken(auth.token)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth))
  }, [auth])

  const login = (token, user) => setAuth({ token, user })
  const logout = () => setAuth({ token: null, user: null })

  const value = useMemo(
    () => ({ ...auth, login, logout, isAuthenticated: Boolean(auth.token) }),
    [auth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
