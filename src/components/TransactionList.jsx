import { formatDateTime } from '../utils/date.js'
import { formatMoney } from '../utils/money.js'

function describe(t) {
  if (t.type === 'topup') return 'Top-up'
  return `${t.direction === 'out' ? 'To' : 'From'} ${t.counterparty.name}`
}

export default function TransactionList({ transactions }) {
  if (transactions.length === 0) return <p>No transactions found.</p>

  return (
    <ul className="transactions">
      {/* `key` tells React which item is which when the list changes. */}
      {transactions.map((t) => (
        <li key={t.id}>
          <div>
            <p className="who">{describe(t)}</p>
            {t.note && <p>{t.note}</p>}
            <p className="hint">{formatDateTime(t.createdAt)}</p>
          </div>
          {/* The sign carries the meaning, so it does not depend on colour. */}
          <p className={t.direction === 'in' ? 'money in' : 'money'}>
            {t.direction === 'in' ? '+' : '−'}{formatMoney(t.amount)}
          </p>
        </li>
      ))}
    </ul>
  )
}
