import { useState } from 'react'
import FormField from '../components/FormField.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useForm } from '../hooks/useForm.js'
import { updateMe } from '../services/walletService.js'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const [saved, setSaved] = useState(false)
  const form = useForm({ name: user.name }, async (values) => {
    setSaved(false)
    // Updating the context re-renders every component that shows the name.
    updateUser(await updateMe({ name: values.name }))
    setSaved(true)
  })

  return (
    <main className="page">
      <h1>Profile</h1>
      <form className="card" onSubmit={form.handleSubmit} noValidate>
        {form.message && <p className="error" role="alert">{form.message}</p>}
        {saved && <p className="success" role="status">Saved.</p>}
        <FormField label="Name" autoComplete="name" {...form.bind('name')} />
        <dl>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>Member since</dt>
          <dd>{new Date(user.createdAt).toLocaleDateString('en-SG')}</dd>
        </dl>
        <button disabled={form.submitting}>{form.submitting ? 'Saving…' : 'Save'}</button>
      </form>
    </main>
  )
}
