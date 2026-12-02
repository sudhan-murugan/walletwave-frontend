import { useEffect, useState } from 'react'
import { parseError } from '../services/api.js'

// Loads data when a component appears, and again whenever `request` changes.
// Define `request` outside the component or wrap it in useCallback: a plain function
// created during render is new every time, which would make the effect run forever.
export function useApi(request) {
  const [state, setState] = useState({ request: null, status: 'loading', data: null, message: '' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false
    request()
      .then((data) => !ignore && setState({ request, status: 'ready', data, message: '' }))
      .catch((err) => {
        if (ignore) return
        const { message, fields } = parseError(err)
        setState({ request, status: 'error', data: null, message: Object.values(fields)[0] ?? message })
      })
    return () => {
      ignore = true
    }
  }, [request, attempt])

  const reload = () => {
    setState({ request: null, status: 'loading', data: null, message: '' })
    setAttempt((n) => n + 1)
  }

  // A result from an older request is out of date, so count it as still loading.
  if (state.request !== request) return { status: 'loading', data: null, message: '', reload }
  return { status: state.status, data: state.data, message: state.message, reload }
}
