// Shows the loading and error states of useApi. `children` is a function, called
// only once there is data to show.
export default function AsyncContent({ result, children }) {
  if (result.status === 'loading') return <p role="status">Loading…</p>
  if (result.status === 'error') {
    return (
      <>
        <p role="alert">{result.message}</p>
        <button onClick={result.reload}>Try again</button>
      </>
    )
  }
  return children(result.data)
}
