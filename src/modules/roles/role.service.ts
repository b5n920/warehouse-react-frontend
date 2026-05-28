import client from '../../api/client'
import type { Role } from '../../types'

export const getRoles = async () => {
  const { data } = await client.get<Role[]>('/api/roles')
  return data
}
