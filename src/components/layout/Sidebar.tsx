import { Link } from 'react-router-dom'
import { useRole } from '../../hooks/useRole'

export default function Sidebar() {
  const role = useRole()

  return (
    <aside style={{ width: 220, borderRight: '1px solid #e2e8f0', padding: 16 }}>
      <h3>Warehouse</h3>
      <nav style={{ display: 'grid', gap: 8 }}>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/users">Users</Link>
        <Link to="/roles">Roles</Link>
      </nav>
      <p style={{ marginTop: 16, fontSize: 12, color: '#475569' }}>Role: {role ?? 'guest'}</p>
    </aside>
  )
}
