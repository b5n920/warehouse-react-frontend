import type { RoleName } from '../../types'

const ROLE_NAMES: RoleName[] = ['ADMIN', 'MANAGER', 'WORKER']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function toRoleName(value: unknown): RoleName | null {
  if (typeof value !== 'string') return null
  const normalized = value.toUpperCase()
  return ROLE_NAMES.includes(normalized as RoleName) ? (normalized as RoleName) : null
}

export function resolveRoleName(user: unknown): RoleName | null {
  if (!isRecord(user)) return null

  const roleName = toRoleName(user.roleName)
  if (roleName) return roleName

  if (isRecord(user.role)) {
    const nestedRole = toRoleName(user.role.name)
    if (nestedRole) return nestedRole
  }

  return toRoleName(user.role)
}
