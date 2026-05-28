import client from '../../api/client'
import type { User } from '../../types'

export const getUsers = async () => {
  const { data } = await client.get<User[]>('/api/users')
  return data
}

export const getUserById = async (id: string) => {
  const { data } = await client.get<User>(`/api/users/${id}`)
  return data
}

export const deleteUser = async (id: string) => {
  const { data } = await client.delete(`/api/users/${id}`)
  return data
}
