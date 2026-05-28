import { useAuth } from './useAuth'
import { resolveRoleName } from '../modules/auth/role.utils'

export const useRole = () => {
  const { user } = useAuth()
  return resolveRoleName(user)
}
