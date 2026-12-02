import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import AsyncContent from '../components/AsyncContent.jsx'
import BalanceCard from '../components/BalanceCard.jsx'
import TransactionList from '../components/TransactionList.jsx'
import { useApi } from '../hooks/useApi.js'
import { useAuth } from '../hooks/useAuth.js'
import { fetchRecent, fetchSpending } from '../services/transactionService.js'

// lazy() downloads the large chart library only when the chart is first shown.
// Suspense displays the fallback until it arrives.
const SpendingChart = lazy(() => import('../components/SpendingChart.jsx'))

export default function Dashboard() {
  const { user } = useAuth()
  const recent = useApi(fetchRecent)
  const spending = useApi(fetchSpending)

  return (
    <main className="page">
      <h1>Hello, {user.name}</h1>
      <BalanceCard />
      <div className="actions">
        <Link className="button" to="/send">Send money</Link>
        <Link className="button" to="/topup">Top up</Link>
      </div>

      <section className="panel">
        <h2>Money sent, last 30 days</h2>
        <AsyncContent result={spending}>
          {(data) => (
            <Suspense fallback={<p role="status">Loading…</p>}>
              <SpendingChart spending={data} />
            </Suspense>
          )}
        </AsyncContent>
      </section>

      <section className="panel">
        <h2>Recent transactions</h2>
        <AsyncContent result={recent}>
          {(data) => <TransactionList transactions={data.transactions} />}
        </AsyncContent>
        <p><Link to="/transactions">View all</Link></p>
      </section>
    </main>
  )
}
