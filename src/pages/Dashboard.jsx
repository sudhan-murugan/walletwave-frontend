import { useAuth } from '../hooks/useAuth.js'

// The balance, recent transactions and chart are added in Phases 5 and 6.
export default function Dashboard() {
  const { user } = useAuth()

  return (
    <main className="page">
      <h1>Hello, {user.name}</h1>
      <p>You are logged in as {user.email}.</p>
    </main>
  )
}
