import { useState, useEffect } from 'react'
import './App.css'

export default function App() {

  const [quotes,  setQuotes]  = useState([])
  const [search,  setSearch]  = useState('')
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(false)

  useEffect(() => {
    fetchQuotes()
  }, [])

  async function fetchQuotes() {
    try {
      setLoading(true)
      setError(false)
      const res = await fetch('https://dummyjson.com/quotes?limit=0')
      const data = await res.json()
      setQuotes(data.quotes)
    } catch (err) {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  const filtered = quotes.filter(q =>
    q.quote.toLowerCase().includes(search.toLowerCase()) ||
    q.author.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">

      {/* Header */}
      <div className="header">
        <h1>"Quote Note"</h1>
        <p> Quotes from your favourite authors</p>
      </div>

      {/* Search */}
      <input
        className="search"
        type="text"
        placeholder="Search by quote or author..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Loading */}
      {loading && (
        <div className="center">
          <div className="spinner"></div>
          <p className="msg">Loading quotes...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="center">
          <p className="msg">Something went wrong.</p>
          <button className="btn" onClick={fetchQuotes}>Try Again</button>
        </div>
      )}

      {/* No results */}
      {!loading && !error && filtered.length === 0 && (
        <div className="center">
          <p className="msg">No results for "{search}"</p>
          <button className="btn" onClick={() => setSearch('')}>Clear Search</button>
        </div>
      )}

      {/* Count */}
      {!loading && !error && filtered.length > 0 && (
        <p className="count">{filtered.length} quotes found</p>
      )}

      {/* Cards */}
      {!loading && !error && (
        <div className="grid">
          {filtered.map(q => (
            <div key={q.id} className="card">
              <p className="quote">"{q.quote}"</p>
              <div className="author-row">
                <div className="avatar">
                  {q.author.charAt(0)}
                </div>
                <p className="author">{q.author}</p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}