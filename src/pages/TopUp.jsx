import { useState } from 'react'
import { Link } from 'react-router'
import FormField from '../components/FormField.jsx'
import { useForm } from '../hooks/useForm.js'
import { FormError } from '../services/api.js'
import { topUp } from '../services/walletService.js'
import { formatMoney, isValidAmount } from '../utils/money.js'

export default function TopUp() {
  const [result, setResult] = useState(null)
  const form = useForm({ amount: '' }, async (values, reset) => {
    setResult(null)
    const amount = values.amount.trim()
    if (!isValidAmount(amount)) throw new FormError({ amount: 'Enter an amount such as 10 or 10.50' })
    setResult(await topUp({ amount }))
    reset()
  })

  return (
    <main className="page">
      <h1>Top up</h1>
      <form className="card" onSubmit={form.handleSubmit} noValidate>
        {form.message && <p className="error" role="alert">{form.message}</p>}
        {result && (
          <p className="success" role="status">
            Added {formatMoney(result.transaction.amount)}. New balance:{' '}
            {formatMoney(result.wallet.balance, result.wallet.currency)}.
          </p>
        )}
        {/* text + inputMode: a number input would accept values such as 1e3 */}
        <FormField label="Amount (SGD)" inputMode="decimal" autoComplete="off" {...form.bind('amount')} />
        <button disabled={form.submitting}>{form.submitting ? 'Adding…' : 'Add money'}</button>
        <p className="hint">Demo only: no real payment is taken.</p>
      </form>
      <p><Link to="/dashboard">Back to dashboard</Link></p>
    </main>
  )
}
