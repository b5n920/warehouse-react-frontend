import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import { getUserById } from './user.service'

export default function UserDetailPage() {
  const { id = '' } = useParams()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['users', id],
    queryFn: () => getUserById(id),
    enabled: Boolean(id),
  })

  if (isLoading) return <p>Loading user...</p>
  if (isError || !data) return <p>User not found.</p>

  return (
    <section>
      <h2>User Details</h2>
      <p>
        <strong>ID:</strong> {data.id}
      </p>
      <p>
        <strong>Email:</strong> {data.email}
      </p>
      <p>
        <strong>Role:</strong> <Badge role={data.role.name} />
      </p>
    </section>
  )
}
