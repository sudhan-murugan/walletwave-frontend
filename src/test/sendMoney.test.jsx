import { act, fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { ann, httpError, mockApi, renderApp } from './renderApp.jsx'

const routes = {
  'GET /auth/me': () => ({ user: ann }),
  'GET /wallet': () => ({ wallet: { balance: '100.00', currency: 'SGD' } }),
  'GET /users/search': () => ({ user: { name: 'Bob', email: 'bob@test.com' } }),
  'POST /transfers': () => ({
    wallet: { balance: '69.90', currency: 'SGD' },
    transaction: { amount: '30.10', recipient: { name: 'Bob' } },
  }),
}

async function fillIn({ email = 'bob@test.com', amount = '30.10' } = {}) {
  const user = userEvent.setup()
  await user.type(await screen.findByLabelText('Recipient’s email'), email)
  await user.type(screen.getByLabelText('Amount (SGD)'), amount)
  await user.click(screen.getByRole('button', { name: 'Continue' }))
}

const confirmButton = () => screen.findByRole('button', { name: 'Confirm and send' })

test('sends only after the recipient and amount are confirmed', async () => {
  const { post } = mockApi(routes)
  renderApp('/send', { loggedIn: true })
  await fillIn()

  const button = await confirmButton()
  expect(screen.getByText('Bob (bob@test.com)')).toBeInTheDocument()
  expect(screen.getByText('$30.10')).toBeInTheDocument()
  expect(post).not.toHaveBeenCalled()

  await userEvent.click(button)
  expect(await screen.findByText('You sent $30.10 to Bob.')).toBeInTheDocument()
  expect(screen.getByText('New balance: $69.90')).toBeInTheDocument()
  // The amount is sent as text, so it never becomes a floating-point number.
  expect(post).toHaveBeenCalledWith('/transfers', { recipientEmail: 'bob@test.com', amount: '30.10', note: '' })
})

test('three instant clicks send only one transfer', async () => {
  const { post } = mockApi(routes)
  renderApp('/send', { loggedIn: true })
  await fillIn()
  const form = (await confirmButton()).closest('form')

  // Submitting inside one event leaves React no chance to disable the button.
  await act(async () => {
    fireEvent.submit(form)
    fireEvent.submit(form)
    fireEvent.submit(form)
  })
  await screen.findByText('You sent $30.10 to Bob.')
  expect(post).toHaveBeenCalledTimes(1)
})

test.each([
  [{ email: 'ann@test.com' }, 'You cannot send money to yourself'],
  [{ amount: '1.005' }, 'Enter an amount such as 10 or 10.50'],
  [{ amount: '0' }, 'Enter an amount such as 10 or 10.50'],
])('%o is stopped before confirming', async (values, message) => {
  mockApi(routes)
  renderApp('/send', { loggedIn: true })
  await fillIn(values)
  expect(await screen.findByText(message)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Confirm and send' })).not.toBeInTheDocument()
})

test('an unknown recipient is reported next to the field', async () => {
  mockApi({
    ...routes,
    'GET /users/search': () => {
      throw httpError(404, { message: 'No user found with that email' })
    },
  })
  renderApp('/send', { loggedIn: true })
  await fillIn()
  expect(await screen.findByText('No user found with that email')).toBeInTheDocument()
})

test('insufficient balance is shown and Back keeps the details', async () => {
  mockApi({
    ...routes,
    'POST /transfers': () => {
      throw httpError(409, { message: 'Insufficient balance' })
    },
  })
  renderApp('/send', { loggedIn: true })
  await fillIn()
  await userEvent.click(await confirmButton())
  expect(await screen.findByRole('alert')).toHaveTextContent('Insufficient balance')

  await userEvent.click(screen.getByRole('button', { name: 'Back' }))
  expect(screen.getByLabelText('Amount (SGD)')).toHaveValue('30.10')
})

test('with no reply from the server, it does not claim the transfer failed', async () => {
  mockApi({
    ...routes,
    'POST /transfers': () => {
      throw new Error('Network Error')
    },
  })
  renderApp('/send', { loggedIn: true })
  await fillIn()
  await userEvent.click(await confirmButton())
  expect(await screen.findByRole('alert')).toHaveTextContent('Check your balance before trying again')
})
