import { Search, X } from 'lucide-react'
import { useRef } from 'react'

export function SearchBar({ query, setQuery, messages }) {
  const input = useRef(null)

  function clear() {
    setQuery('')
    input.current.focus()
  }

  return (
    <div className="search-bar" role="search">
      <Search className="search-icon" size={19} aria-hidden="true" />
      <label className="sr-only" htmlFor="car-search">{messages.searchLabel}</label>
      <input
        ref={input}
        id="car-search"
        type="search"
        autoComplete="off"
        placeholder={messages.searchPlaceholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {query && (
        <button className="clear-search" type="button" onClick={clear} aria-label={messages.clearSearch}>
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
