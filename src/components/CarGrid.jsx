import { CarCard } from './CarCard'

export function CarGrid({ cars, language, messages, onOpen }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} language={language} messages={messages} onOpen={onOpen} />
      ))}
    </div>
  )
}
