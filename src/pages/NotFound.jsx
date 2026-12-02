import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="page">
      <h1>Page not found</h1>
      {/* Link changes the URL without reloading the page, unlike <a href>. */}
      <Link to="/">Back to home</Link>
    </main>
  )
}
