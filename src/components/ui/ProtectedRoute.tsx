import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import type { RoleName } from '../../types'
import { resolveRoleName } from '../../modules/auth/role.utils'

interface ProtectedRouteProps {
  children: ReactNode
  allowedRoles?: RoleName[]
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user } = useAuth()
  const role = resolveRoleName(user)

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && (!role || !allowedRoles.includes(role))) {
    return <Navigate to="/unauthorized" replace />
  }

  return <>{children}</>
}
