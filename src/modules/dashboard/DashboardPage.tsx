import { useAuth } from '../../hooks/useAuth'

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <section>
      <h2>Dashboard</h2>
      <p>Welcome back, {user?.email}.</p>
    </section>
  )
}
