// → Gère l’authentification : inscription, connexion, déconnexion et utilisateur courant


import React, { createContext, useState, useEffect, useContext } from 'react'
import { storage } from '../services/storage'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const u = storage.getCurrentUser()
    if (u) setUser(u)
  }, [])

  const signIn = (email, password) => {
    const found = storage.findUserByEmailAndPassword(email, password)
    if (found) {
      storage.setCurrentUser(found)
      setUser(found)
      return { success: true }
    }
    return { success: false, message: 'Email ou mot de passe incorrect' }
  }

  const register = ({ name, email, password }) => {
    const result = storage.createUser({ name, email, password })
    if (result.success) {
      storage.setCurrentUser(result.user)
      setUser(result.user)
    }
    return result
  }

  const signOut = () => {
    storage.removeCurrentUser()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, signIn, register, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  return useContext(AuthContext)
}
