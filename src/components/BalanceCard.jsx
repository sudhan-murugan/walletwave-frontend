import AsyncContent from './AsyncContent.jsx'
import { useApi } from '../hooks/useApi.js'
import { fetchWallet } from '../services/walletService.js'
import { formatMoney } from '../utils/money.js'

export default function BalanceCard() {
  const wallet = useApi(fetchWallet)

  return (
    <section className="balance" aria-label="Balance">
      <p>Available balance</p>
      <AsyncContent result={wallet}>
        {(data) => <p className="amount">{formatMoney(data.balance, data.currency)}</p>}
      </AsyncContent>
    </section>
  )
}
