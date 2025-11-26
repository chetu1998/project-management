import React, {createContext, useContext, useState} from 'react'

const AuthContext = createContext()

const getInitialUser = () => {
  const raw = localStorage.getItem('auth')
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw)
    return parsed.user || null
  } catch {
    return null
  }
}

export const AuthProvider = ({children}) => {
  const [user, setUser] = useState(getInitialUser)

  const login = (data) => {
    setUser(data.user)
    localStorage.setItem('auth', JSON.stringify(data))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth')
  }

  return (
    <AuthContext.Provider value={{user, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
