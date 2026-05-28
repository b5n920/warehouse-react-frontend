import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import ProtectedRoute from '../components/ui/ProtectedRoute'
import { useAuth } from '../hooks/useAuth'
import LoginPage from '../modules/auth/LoginPage'
import RegisterPage from '../modules/auth/RegisterPage'
import DashboardPage from '../modules/dashboard/DashboardPage'
import RolesPage from '../modules/roles/RolesPage'
import UserDetailPage from '../modules/users/UserDetailPage'
import UsersPage from '../modules/users/UsersPage'

function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

function PrivateLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <AppShell>{children}</AppShell>
    </ProtectedRoute>
  )
}

export function AppRouter() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RegisterPage />
          </PublicOnlyRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <PrivateLayout>
            <DashboardPage />
          </PrivateLayout>
        }
      />
      <Route
        path="/users"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AppShell>
              <UsersPage />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/users/:id"
        element={
          <PrivateLayout>
            <UserDetailPage />
          </PrivateLayout>
        }
      />
      <Route
        path="/roles"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AppShell>
              <RolesPage />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route path="/unauthorized" element={<p style={{ padding: '2rem' }}>Unauthorized.</p>} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
