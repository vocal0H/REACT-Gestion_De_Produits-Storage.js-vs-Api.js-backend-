
// → Simplifie l’accès au contexte d’authentification dans les composants

import { useContext } from 'react'
import { useAuthContext } from '../context/AuthContext'

export function useAuth() {
  return useAuthContext()
}
