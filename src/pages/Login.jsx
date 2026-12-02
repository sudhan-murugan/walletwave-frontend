import { Link, Navigate, useLocation } from 'react-router'
import FormField from '../components/FormField.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useAuthForm } from '../hooks/useAuthForm.js'

export default function Login() {
  const { user, login } = useAuth()
  const location = useLocation()
  const form = useAuthForm({ email: '', password: '' }, login)

  // Already logged in, or login just succeeded: go to the page they wanted.
  if (user) return <Navigate to={location.state?.from ?? '/dashboard'} replace />

  return (
    <main className="page">
      <h1>Log in</h1>
      <form className="card" onSubmit={form.handleSubmit} noValidate>
        {form.message && <p className="error" role="alert">{form.message}</p>}
        <FormField label="Email" type="email" autoComplete="email" {...form.bind('email')} />
        <FormField label="Password" type="password" autoComplete="current-password" {...form.bind('password')} />
        <button disabled={form.submitting}>{form.submitting ? 'Logging in…' : 'Log in'}</button>
      </form>
      <p>New here? <Link to="/register" state={location.state}>Create an account</Link></p>
    </main>
  )
}
