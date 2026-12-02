import axios from 'axios'

const TOKEN_KEY = 'walletwave_token'

// localStorage survives page reloads, so the user stays logged in.
export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

// One shared axios instance, so the API address is set in a single place.
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
})

// Interceptors run on EVERY request or response.
// Request: attach the JWT so each page does not have to.
api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let onUnauthorized = () => {}
// AuthContext registers here to hear that the session has ended.
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler
}

// Response: a 401 for our CURRENT token means it expired or was revoked. Comparing
// tokens ignores a failed login (no token) and late replies to an older session.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const token = getToken()
    const sent = error.config?.headers?.Authorization
    if (error.response?.status === 401 && token && sent === `Bearer ${token}`) onUnauthorized()
    return Promise.reject(error)
  },
)

// Thrown by a form's own checks, e.g. new FormError({ amount: 'Enter an amount' }).
export class FormError extends Error {
  constructor(fields) {
    super('Please fix the highlighted fields')
    this.fields = fields
  }
}

// Turns an error into text for the user and per-field messages for forms.
export function parseError(error) {
  if (error instanceof FormError) return { message: error.message, fields: error.fields }

  const data = error.response?.data
  return {
    message: error.userMessage ?? data?.message ?? 'Could not reach the server. Please try again.',
    fields: Object.fromEntries((data?.errors ?? []).map((e) => [e.field, e.message])),
  }
}

export default api
