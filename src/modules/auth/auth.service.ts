import client from '../../api/client'
import type { AuthResponse, LoginPayload, RegisterPayload, User } from '../../types'

export const login = async (payload: LoginPayload) => {
  const { data } = await client.post<AuthResponse>('/api/auth/login', payload)
  return data
}

export const register = async (payload: RegisterPayload) => {
  const { data } = await client.post<AuthResponse>('/api/auth/register', payload)
  return data
}

export const getMe = async () => {
  const { data } = await client.get<User>('/api/auth/me')
  return data
}
