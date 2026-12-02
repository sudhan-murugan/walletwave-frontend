import { useRef, useState } from 'react'
import { parseError } from '../services/api.js'

const noError = { message: '', fields: {} }

// State and submit handling shared by every form.
export function useForm(initialValues, submit) {
  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState(noError)
  const [submitting, setSubmitting] = useState(false)
  // State changes only appear at the next render, so a very fast second click could
  // still see submitting === false. A ref changes immediately, so it can block it.
  const busy = useRef(false)

  // A "controlled input": React state is the single source of the input's value.
  const bind = (name) => ({
    name,
    value: values[name],
    error: error.fields[name],
    onChange: (e) => setValues((prev) => ({ ...prev, [name]: e.target.value })),
  })

  const reset = () => {
    setValues(initialValues)
    setError(noError)
  }

  const handleSubmit = async (e) => {
    e.preventDefault() // stop the browser from reloading the page
    if (busy.current) return
    busy.current = true
    setError(noError)
    setSubmitting(true)
    try {
      await submit(values, reset)
    } catch (err) {
      setError(parseError(err))
    } finally {
      busy.current = false
      setSubmitting(false)
    }
  }

  return { values, bind, handleSubmit, submitting, message: error.message, reset }
}
