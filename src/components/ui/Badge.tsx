import type { RoleName } from '../../types'

const colorMap: Record<RoleName, string> = {
  ADMIN: '#7c3aed',
  MANAGER: '#0284c7',
  WORKER: '#059669',
}

export default function Badge({ role }: { role: RoleName }) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: '0.75rem',
        fontWeight: 700,
        padding: '0.2rem 0.45rem',
        borderRadius: '999px',
        color: '#fff',
        backgroundColor: colorMap[role],
      }}
    >
      {role}
    </span>
  )
}
