import { useState } from 'react'
import { Link } from 'react-router'
import BalanceCard from '../components/BalanceCard.jsx'
import FormField from '../components/FormField.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useForm } from '../hooks/useForm.js'
import { FormError } from '../services/api.js'
import { searchUser, sendMoney } from '../services/walletService.js'
import { formatMoney, isValidAmount } from '../utils/money.js'

// Three steps: enter details -> confirm -> done. Which one shows depends on state.
export default function SendMoney() {
  const { user } = useAuth()
  const [draft, setDraft] = useState(null) // the checked transfer, waiting for confirmation
  const [result, setResult] = useState(null)

  const details = useForm({ recipientEmail: '', amount: '', note: '' }, async (values) => {
    const email = values.recipientEmail.trim().toLowerCase()
    const amount = values.amount.trim()
    const fields = {}
    if (!email) fields.recipientEmail = 'Enter the recipient’s email'
    if (email === user.email) fields.recipientEmail = 'You cannot send money to yourself'
    if (!isValidAmount(amount)) fields.amount = 'Enter an amount such as 10 or 10.50'
    if (Object.keys(fields).length > 0) throw new FormError(fields)

    let recipient
    try {
      recipient = await searchUser(email)
    } catch (err) {
      // 400 = not a valid email, 404 = nobody has it. Show either next to the field.
      if (err.response?.status === 404) throw new FormError({ recipientEmail: err.response.data.message })
      if (err.response?.status === 400) throw new FormError({ recipientEmail: 'Enter a valid email' })
      throw err
    }
    setDraft({ recipient, amount, note: values.note.trim() })
  })

  const confirm = useForm({}, async () => {
    const { recipient, amount, note } = draft
    setResult(await sendMoney({ recipientEmail: recipient.email, amount, note }))
  })

  const goBack = () => {
    setDraft(null)
    confirm.reset()
  }

  const startAgain = () => {
    setResult(null)
    goBack()
    details.reset()
  }

  if (result) {
    const { transaction, wallet } = result
    return (
      <main className="page">
        <h1>Money sent</h1>
        <div className="card">
          <p className="success" role="status">
            You sent {formatMoney(transaction.amount)} to {transaction.recipient.name}.
          </p>
          <p>New balance: {formatMoney(wallet.balance, wallet.currency)}</p>
          <button onClick={startAgain}>Send again</button>
        </div>
        <p><Link to="/dashboard">Back to dashboard</Link></p>
      </main>
    )
  }

  if (draft) {
    return (
      <main className="page">
        <h1>Confirm</h1>
        <form className="card" onSubmit={confirm.handleSubmit}>
          {confirm.message && <p className="error" role="alert">{confirm.message}</p>}
          <dl>
            <dt>To</dt>
            <dd>{draft.recipient.name} ({draft.recipient.email})</dd>
            <dt>Amount</dt>
            <dd>{formatMoney(draft.amount)}</dd>
            {draft.note && (
              <>
                <dt>Note</dt>
                <dd>{draft.note}</dd>
              </>
            )}
          </dl>
          <button disabled={confirm.submitting}>{confirm.submitting ? 'Sending…' : 'Confirm and send'}</button>
          <button type="button" className="secondary" onClick={goBack} disabled={confirm.submitting}>Back</button>
        </form>
      </main>
    )
  }

  return (
    <main className="page">
      <h1>Send money</h1>
      <BalanceCard />
      <form className="card" onSubmit={details.handleSubmit} noValidate>
        {details.message && <p className="error" role="alert">{details.message}</p>}
        <FormField label="Recipient’s email" type="email" autoComplete="off" {...details.bind('recipientEmail')} />
        <FormField label="Amount (SGD)" inputMode="decimal" autoComplete="off" {...details.bind('amount')} />
        <FormField label="Note (optional)" maxLength={140} autoComplete="off" {...details.bind('note')} />
        <button disabled={details.submitting}>{details.submitting ? 'Checking…' : 'Continue'}</button>
      </form>
    </main>
  )
}
