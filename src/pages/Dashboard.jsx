import { Link } from 'react-router'
import BalanceCard from '../components/BalanceCard.jsx'
import { useAuth } from '../hooks/useAuth.js'

// Recent transactions and the spending chart are added in Phase 6.
export default function Dashboard() {
  const { user } = useAuth()

  return (
    <main className="page">
      <h1>Hello, {user.name}</h1>
      <BalanceCard />
      <div className="actions">
        <Link className="button" to="/send">Send money</Link>
        <Link className="button" to="/topup">Top up</Link>
      </div>
    </main>
  )
}
