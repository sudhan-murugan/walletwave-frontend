import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import AsyncContent from '../components/AsyncContent.jsx'
import TransactionList from '../components/TransactionList.jsx'
import { useApi } from '../hooks/useApi.js'
import { fetchTransactions } from '../services/transactionService.js'

export default function Transactions() {
  // The filters live in the URL (?type=topup&page=2), so reloading, bookmarking and
  // the Back button all keep them.
  const [params, setParams] = useSearchParams()
  const query = params.toString()

  // useCallback returns the same function until `query` changes, so useApi reloads
  // only when a filter really changed.
  const request = useCallback(() => fetchTransactions(new URLSearchParams(query)), [query])
  const result = useApi(request)

  const setParam = (name, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    if (name !== 'page') next.delete('page') // a new filter starts at page 1
    setParams(next)
  }

  const bind = (name) => ({
    id: name,
    value: params.get(name) ?? '',
    onChange: (e) => setParam(name, e.target.value),
  })

  return (
    <main className="page">
      <h1>Transactions</h1>

      <div className="filters">
        <div className="field">
          <label htmlFor="type">Type</label>
          <select {...bind('type')}>
            <option value="">All</option>
            <option value="topup">Top-ups</option>
            <option value="transfer">Transfers</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="from">From</label>
          <input type="date" {...bind('from')} />
        </div>
        <div className="field">
          <label htmlFor="to">To</label>
          <input type="date" {...bind('to')} />
        </div>
        {query && <button onClick={() => setParams({})}>Clear</button>}
      </div>

      <section className="panel">
        <AsyncContent result={result}>
          {({ transactions, pagination: { page, total, totalPages } }) => (
            <>
              <TransactionList transactions={transactions} />
              {(totalPages > 1 || page > 1) && (
                <nav className="pagination" aria-label="Pages">
                  <button disabled={page <= 1} onClick={() => setParam('page', String(page - 1))}>Previous</button>
                  <span>Page {page} of {totalPages} ({total} in total)</span>
                  <button disabled={page >= totalPages} onClick={() => setParam('page', String(page + 1))}>Next</button>
                </nav>
              )}
            </>
          )}
        </AsyncContent>
      </section>
    </main>
  )
}
