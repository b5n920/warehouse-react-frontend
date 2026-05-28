import { useAuth } from '../../hooks/useAuth'
import Button from '../ui/Button'

export default function Topbar() {
  const { user, logout } = useAuth()

  return (
    <header
      style={{
        borderBottom: '1px solid #e2e8f0',
        padding: '0.75rem 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>
        <strong>{user?.email}</strong>
      </div>
      <Button onClick={logout}>Logout</Button>
    </header>
  )
}
