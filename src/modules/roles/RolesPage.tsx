import { useQuery } from '@tanstack/react-query'
import Badge from '../../components/ui/Badge'
import { getRoles } from './role.service'

export default function RolesPage() {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ['roles'],
    queryFn: getRoles,
  })

  if (isLoading) return <p>Loading roles...</p>
  if (isError) return <p>Unable to load roles.</p>

  return (
    <section>
      <h2>Roles</h2>
      <div style={{ display: 'flex', gap: 8 }}>
        {data.map((role) => (
          <Badge key={role.id} role={role.name} />
        ))}
      </div>
    </section>
  )
}
