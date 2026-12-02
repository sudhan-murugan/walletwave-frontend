import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'
import App from '../App.jsx'
import { AuthProvider } from '../context/AuthContext.jsx'
import api, { setToken } from '../services/api.js'

export const ann = { id: '1', name: 'Ann', email: 'ann@test.com', role: 'user', createdAt: '2026-01-01T00:00:00Z' }

// An error shaped like the ones axios produces.
export const httpError = (status, data) =>
  Object.assign(new Error(`HTTP ${status}`), { response: { status, data } })

// Replaces the network: `routes` maps "METHOD /path" to a function returning data
// (or throwing). Everything else in the app runs for real.
export function mockApi(routes) {
  const call = (method) => async (url, data) => {
    const handler = routes[`${method} ${url}`]
    if (!handler) throw new Error(`Unexpected request: ${method} ${url}`)
    return { data: await handler(data) }
  }
  vi.spyOn(api, 'get').mockImplementation((url, config) => call('GET')(url, config?.params))
  return {
    post: vi.spyOn(api, 'post').mockImplementation(call('POST')),
    put: vi.spyOn(api, 'put').mockImplementation(call('PUT')),
  }
}

export function renderApp(path, { loggedIn = false } = {}) {
  if (loggedIn) setToken('test-token')
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )
}
