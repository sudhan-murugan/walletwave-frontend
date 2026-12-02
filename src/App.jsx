import { Route, Routes } from 'react-router'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'

// Maps URLs to pages. The browser never reloads: React Router swaps the page.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
