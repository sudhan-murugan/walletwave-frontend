import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

// Wraps pages that need a login. <Outlet /> is where the matched page renders.
// This is for user experience only: the API enforces the real security.
export default function ProtectedRoute() {
  const { user, status, retry } = useAuth()
  const location = useLocation()

  if (status === 'loading') return <p className="page" role="status">Loading…</p>
  if (status === 'error') {
    return (
      <main className="page">
        <p role="alert">Could not reach the server.</p>
        <button onClick={retry}>Try again</button>
      </main>
    )
  }
  // Remember where the user was going, so login can send them back there.
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}
