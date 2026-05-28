import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import Table from '../../components/ui/Table'
import type { User } from '../../types'
import { getUsers } from './user.service'

export default function UsersPage() {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  })

  if (isLoading) return <p>Loading users...</p>
  if (isError) return <p>Unable to load users.</p>

  return (
    <section>
      <h2>Users</h2>
      <Table<User>
        rows={data}
        columns={[
          { key: 'email', header: 'Email' },
          {
            key: 'role',
            header: 'Role',
            render: (user) => <Badge role={user.role.name} />,
          },
          {
            key: 'id',
            header: 'Details',
            render: (user) => <Link to={`/users/${user.id}`}>View</Link>,
          },
        ]}
      />
    </section>
  )
}
