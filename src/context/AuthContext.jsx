import { useEffect, useState } from 'react'
import { AuthContext } from '../hooks/useAuth.js'
import { clearToken, getToken, setToken, setUnauthorizedHandler } from '../services/api.js'
import { fetchMe, loginUser, registerUser } from '../services/authService.js'

export function AuthProvider({ children }) {
  // useState keeps a value between renders; changing it re-renders the component.
  const [user, setUser] = useState(null)
  // 'loading' (checking a saved token) | 'ready' | 'error' (server unreachable)
  const [status, setStatus] = useState(getToken() ? 'loading' : 'ready')
  const [attempt, setAttempt] = useState(0)

  const logout = () => {
    clearToken()
    setUser(null)
    setStatus('ready')
  }

  // useEffect runs after rendering, for work outside React such as API calls.
  // It runs again only when something in its [dependency list] changes.
  useEffect(() => {
    setUnauthorizedHandler(logout)
    const token = getToken()
    if (!token) return

    // Restore the session after a page reload. The cleanup function below sets
    // `ignore`, so a reply that arrives too late does not overwrite newer state.
    let ignore = false
    fetchMe()
      .then((me) => {
        if (ignore) return
        setUser(me)
        setStatus('ready')
      })
      .catch((err) => {
        // A 401 already logged out through the handler. Anything else (such as
        // no network) keeps the token, so the user can simply retry.
        if (!ignore && err.response?.status !== 401) setStatus('error')
      })
    return () => {
      ignore = true
    }
  }, [attempt])

  const retry = () => {
    setStatus('loading')
    setAttempt((n) => n + 1)
  }

  const startSession = ({ token, user }) => {
    setToken(token)
    setUser(user)
    setStatus('ready')
  }

  const value = {
    user,
    status,
    retry,
    logout,
    updateUser: setUser,
    login: async (data) => startSession(await loginUser(data)),
    register: async (data) => startSession(await registerUser(data)),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
