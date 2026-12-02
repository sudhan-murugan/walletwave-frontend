import { useApi } from '../hooks/useApi.js'
import { fetchWallet } from '../services/walletService.js'
import { formatMoney } from '../utils/money.js'

export default function BalanceCard() {
  const { status, data: wallet, message, reload } = useApi(fetchWallet)

  return (
    <section className="balance" aria-label="Balance">
      <p>Available balance</p>
      {status === 'loading' && <p role="status">Loading…</p>}
      {status === 'error' && (
        <>
          <p role="alert">{message}</p>
          <button onClick={reload}>Try again</button>
        </>
      )}
      {status === 'ready' && <p className="amount">{formatMoney(wallet.balance, wallet.currency)}</p>}
    </section>
  )
}
