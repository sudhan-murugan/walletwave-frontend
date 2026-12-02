import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { ann, mockApi, renderApp } from './renderApp.jsx'

const row = (id, extra) => ({
  id, type: 'transfer', direction: 'out', amount: '5.00', note: null,
  counterparty: { name: 'Bob' }, createdAt: '2026-01-01T16:30:00Z', ...extra,
})

function setup(transactions) {
  const requests = []
  mockApi({
    'GET /auth/me': () => ({ user: ann }),
    'GET /transactions': (params) => {
      requests.push(params.toString())
      const page = Number(params.get('page') ?? 1)
      return { transactions, pagination: { page, limit: 10, total: 12, totalPages: 2 } }
    },
  })
  renderApp('/transactions', { loggedIn: true })
  return requests
}

test('shows direction, sign and Singapore time', async () => {
  setup([row('1'), row('2', { direction: 'in' }), row('3', { type: 'topup', direction: 'in', counterparty: null })])
  expect(await screen.findByText('To Bob')).toBeInTheDocument()
  expect(screen.getByText('From Bob')).toBeInTheDocument()
  expect(screen.getByText('Top-up')).toBeInTheDocument()
  expect(screen.getByText('−$5.00')).toBeInTheDocument()
  expect(screen.getAllByText('+$5.00')).toHaveLength(2)
  // 16:30 UTC on 1 January is already 2 January in Singapore.
  expect(screen.getAllByText(/2 Jan 2026/)).toHaveLength(3)
})

test('changing a filter goes back to page 1', async () => {
  const requests = setup([row('1')])
  await userEvent.click(await screen.findByRole('button', { name: 'Next' }))
  await screen.findByText(/Page 2 of 2/)
  await userEvent.selectOptions(screen.getByLabelText('Type'), 'transfer')
  await screen.findByText(/Page 1 of 2/)
  expect(requests).toEqual(['', 'page=2', 'type=transfer'])
})

test('shows an empty state', async () => {
  setup([])
  expect(await screen.findByText('No transactions found.')).toBeInTheDocument()
})
