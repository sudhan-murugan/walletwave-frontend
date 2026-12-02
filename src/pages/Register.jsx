import { Link, Navigate, useLocation } from 'react-router'
import FormField from '../components/FormField.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useAuthForm } from '../hooks/useAuthForm.js'

export default function Register() {
  const { user, register } = useAuth()
  const location = useLocation()
  const form = useAuthForm({ name: '', email: '', password: '' }, register)

  if (user) return <Navigate to={location.state?.from ?? '/dashboard'} replace />

  return (
    <main className="page">
      <h1>Create an account</h1>
      <form className="card" onSubmit={form.handleSubmit} noValidate>
        {form.message && <p className="error" role="alert">{form.message}</p>}
        <FormField label="Name" autoComplete="name" {...form.bind('name')} />
        <FormField label="Email" type="email" autoComplete="email" {...form.bind('email')} />
        <FormField label="Password (at least 8 characters)" type="password" autoComplete="new-password" {...form.bind('password')} />
        <button disabled={form.submitting}>{form.submitting ? 'Creating…' : 'Create account'}</button>
      </form>
      <p>Already registered? <Link to="/login" state={location.state}>Log in</Link></p>
    </main>
  )
}
