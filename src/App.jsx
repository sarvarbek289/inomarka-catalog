import { useRef, useState } from 'react'
import { CarGrid } from './components/CarGrid'
import { CarModal } from './components/CarModal'
import { EmptyState } from './components/EmptyState'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { SearchBar } from './components/SearchBar'
import cars from './data/cars.json'
import { useLanguage } from './hooks/useLanguage'
import { resultCount } from './i18n'

export default function App() {
  const { language, setLanguage, messages } = useLanguage()
  const [query, setQuery] = useState('')
  const [selectedCar, setSelectedCar] = useState(null)
  const trigger = useRef(null)
  const search = query.trim().toLowerCase().replace(/\s+/g, ' ')
  const matches = cars.filter(({ brand, model }) => `${brand} ${model}`.toLowerCase().includes(search))

  function openCar(car, button) {
    trigger.current = button
    setSelectedCar(car)
  }

  function closeCar() {
    setSelectedCar(null)
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }

  function resetSearch() {
    setQuery('')
    document.getElementById('car-search').focus()
  }

  return (
    <>
      <a className="skip-link" href="#catalog">{messages.skip}</a>
      <Header language={language} setLanguage={setLanguage} messages={messages} />
      <main>
        <Hero messages={messages} />
        <section id="catalog" className="catalog shell" aria-labelledby="catalog-title" tabIndex={-1}>
          <div className="catalog-header">
            <div>
              <h2 id="catalog-title">{messages.catalogTitle}</h2>
              <p className="catalog-count" role="status">{resultCount(matches.length, language, messages)}</p>
            </div>
            <SearchBar query={query} setQuery={setQuery} messages={messages} />
          </div>
          {matches.length > 0 ? (
            <CarGrid cars={matches} language={language} messages={messages} onOpen={openCar} />
          ) : (
            <EmptyState messages={messages} hasQuery={Boolean(search)} onClear={resetSearch} />
          )}
        </section>
      </main>
      <Footer messages={messages} />
      {selectedCar && <CarModal car={selectedCar} language={language} messages={messages} onClose={closeCar} />}
    </>
  )
}
