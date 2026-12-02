import { createContext, useContext } from 'react'

// Context shares a value with every component below its Provider, so it does not
// have to be passed down through props at each level.
export const AuthContext = createContext(null)

// A custom hook: a function starting with "use" that calls other hooks.
export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside AuthProvider')
  return auth
}
