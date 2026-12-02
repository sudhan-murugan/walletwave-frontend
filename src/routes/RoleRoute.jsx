import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

// Use inside ProtectedRoute, e.g. <Route element={<RoleRoute role="admin" />}>.
export default function RoleRoute({ role }) {
  const { user } = useAuth()
  return user.role === role ? <Outlet /> : <Navigate to="/dashboard" replace />
}
