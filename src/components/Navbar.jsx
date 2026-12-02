import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

export default function Navbar() {
  const { user, status, logout } = useAuth()

  return (
    <header className="navbar">
      <Link to="/" className="brand">WalletWave</Link>
      {/* Empty until the saved login is checked, so the links do not flicker. */}
      {status !== 'loading' && (
        <nav>
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <button onClick={logout}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      )}
    </header>
  )
}
