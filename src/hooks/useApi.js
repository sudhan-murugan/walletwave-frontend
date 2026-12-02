import { useEffect, useState } from 'react'
import { parseError } from '../services/api.js'

// Loads data when a component appears and tracks its loading and error states.
// `request` must be defined outside the component: a function created during
// render is new every time, which would make the effect run forever.
export function useApi(request) {
  const [state, setState] = useState({ status: 'loading', data: null, message: '' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false
    request()
      .then((data) => !ignore && setState({ status: 'ready', data, message: '' }))
      .catch((err) => !ignore && setState({ status: 'error', data: null, message: parseError(err).message }))
    return () => {
      ignore = true
    }
  }, [request, attempt])

  const reload = () => {
    setState({ status: 'loading', data: null, message: '' })
    setAttempt((n) => n + 1)
  }

  return { ...state, reload }
}
