import { useState } from 'react'
import { parseError } from '../services/api.js'

// State and submit handling shared by the Login and Register forms.
export function useAuthForm(initialValues, submit) {
  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState({ message: '', fields: {} })
  const [submitting, setSubmitting] = useState(false)

  // A "controlled input": React state is the single source of the input's value.
  const bind = (name) => ({
    name,
    value: values[name],
    error: error.fields[name],
    onChange: (e) => setValues((prev) => ({ ...prev, [name]: e.target.value })),
  })

  const handleSubmit = async (e) => {
    e.preventDefault() // stop the browser from reloading the page
    setError({ message: '', fields: {} })
    setSubmitting(true)
    try {
      await submit(values)
    } catch (err) {
      setError(parseError(err))
    } finally {
      setSubmitting(false)
    }
  }

  return { bind, handleSubmit, submitting, message: error.message }
}
