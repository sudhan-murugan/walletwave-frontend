import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { getToken } from '../services/api.js'
import { ann, httpError, mockApi, renderApp } from './renderApp.jsx'

const dashboardData = {
  'GET /wallet': () => ({ wallet: { balance: '12.50', currency: 'SGD' } }),
  'GET /transactions': () => ({ transactions: [], pagination: {} }),
  'GET /transactions/spending': () => ({ days: [], total: '0.00' }),
}

async function logIn() {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Email'), 'ann@test.com')
  await user.type(screen.getByLabelText('Password'), 'secret-password')
  await user.click(screen.getByRole('button', { name: 'Log in' }))
}

test('a guest is sent to login, then on to the page they wanted', async () => {
  mockApi({
    ...dashboardData,
    'POST /auth/login': () => ({ token: 'new-token', user: ann }),
  })
  renderApp('/profile')
  expect(screen.getByRole('heading', { name: 'Log in' })).toBeInTheDocument()

  await logIn()
  expect(await screen.findByRole('heading', { name: 'Profile' })).toBeInTheDocument()
  expect(getToken()).toBe('new-token')
})

test('a wrong password shows the error and saves no token', async () => {
  mockApi({
    'POST /auth/login': () => {
      throw httpError(401, { message: 'Incorrect email or password' })
    },
  })
  renderApp('/login')
  await logIn()
  expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect email or password')
  expect(getToken()).toBeNull()
})

test('validation errors appear next to their fields', async () => {
  mockApi({
    'POST /auth/register': () => {
      throw httpError(400, {
        message: 'Validation failed',
        errors: [{ field: 'email', message: 'Enter a valid email' }],
      })
    },
  })
  renderApp('/register')
  await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
  expect(await screen.findByText('Enter a valid email')).toBeInTheDocument()
  expect(screen.getByLabelText('Email')).toBeInvalid()
})

test('a saved token restores the session, and logging out ends it', async () => {
  mockApi({ ...dashboardData, 'GET /auth/me': () => ({ user: ann }) })
  renderApp('/dashboard', { loggedIn: true })
  expect(await screen.findByRole('heading', { name: 'Hello, Ann' })).toBeInTheDocument()
  expect(await screen.findByText('$12.50')).toBeInTheDocument()

  await userEvent.click(screen.getByRole('button', { name: 'Log out' }))
  expect(screen.getByRole('heading', { name: 'Log in' })).toBeInTheDocument()
  expect(getToken()).toBeNull()
})

test('if the server is unreachable, the token is kept and retrying works', async () => {
  let online = false
  mockApi({
    ...dashboardData,
    'GET /auth/me': () => {
      if (!online) throw new Error('Network Error')
      return { user: ann }
    },
  })
  renderApp('/dashboard', { loggedIn: true })
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not reach the server')
  expect(getToken()).toBe('test-token')

  online = true
  await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByRole('heading', { name: 'Hello, Ann' })).toBeInTheDocument()
})
