import { createContext } from 'react'
import type { LoginPayload, RegisterPayload, User } from '../../types'

interface AuthState {
  user: User | null
  token: string | null
}

export interface AuthContextValue extends AuthState {
  isAuthenticated: boolean
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
