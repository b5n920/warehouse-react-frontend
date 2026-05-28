import { useEffect, useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import { isAxiosError } from 'axios'
import type { AuthResponse, LoginPayload, RegisterPayload, User } from '../../types'
import { getMe, login as loginRequest, register as registerRequest } from './auth.service'
import { AuthContext } from './auth.context'

interface AuthState {
  user: User | null
  token: string | null
}

type AuthAction =
  | { type: 'SET_SESSION'; payload: AuthResponse }
  | { type: 'SET_USER'; payload: User }
  | { type: 'LOGOUT' }

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

const getInitialState = (): AuthState => {
  const token = localStorage.getItem(TOKEN_KEY)
  const userRaw = localStorage.getItem(USER_KEY)
  const user = userRaw ? (JSON.parse(userRaw) as User) : null
  return { user, token }
}

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_SESSION':
      return {
        token: action.payload.token,
        user: action.payload.user,
      }
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
      }
    case 'LOGOUT':
      return { token: null, user: null }
    default:
      return state
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, getInitialState)

  const setSession = (response: AuthResponse) => {
    localStorage.setItem(TOKEN_KEY, response.token)
    localStorage.setItem(USER_KEY, JSON.stringify(response.user))
    dispatch({ type: 'SET_SESSION', payload: response })
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    dispatch({ type: 'LOGOUT' })
  }

  useEffect(() => {
    if (!state.token) return

    void (async () => {
      try {
        const currentUser = await getMe()
        localStorage.setItem(USER_KEY, JSON.stringify(currentUser))
        dispatch({ type: 'SET_USER', payload: currentUser })
      } catch (error) {
        // Some backends do not expose /api/auth/me yet.
        // Keep existing session instead of forcing logout on 404.
        if (isAxiosError(error) && error.response?.status === 404) {
          return
        }
        logout()
      }
    })()
  }, [state.token])

  const value = useMemo(
    () => ({
      ...state,
      isAuthenticated: Boolean(state.token && state.user),
      login: async (payload: LoginPayload) => {
        const response = await loginRequest(payload)
        setSession(response)
      },
      register: async (payload: RegisterPayload) => {
        const response = await registerRequest(payload)
        setSession(response)
      },
      logout,
    }),
    [state],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
