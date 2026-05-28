export type RoleName = 'ADMIN' | 'MANAGER' | 'WORKER'

export interface Role {
  id: number
  name: RoleName
}

export interface User {
  id: string
  email: string
  role: Role
}

export interface AuthResponse {
  token: string
  user: User
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload extends LoginPayload {
  roleId?: number
}
