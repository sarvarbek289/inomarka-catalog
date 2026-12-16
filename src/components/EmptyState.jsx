import { SearchX } from 'lucide-react'

export function EmptyState({ messages, hasQuery, onClear }) {
  return (
    <div className="empty-state">
      <SearchX size={32} strokeWidth={1.5} aria-hidden="true" />
      <h3>{messages.emptyTitle}</h3>
      <p>{hasQuery ? messages.emptyDescription : messages.emptyCatalog}</p>
      {hasQuery && <button type="button" className="car-action contact-action" onClick={onClear}>{messages.clearSearch}</button>}
    </div>
  )
}
