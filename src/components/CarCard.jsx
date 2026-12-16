import { Expand } from 'lucide-react'
import { interpolate } from '../i18n'
import { CarActions } from './CarActions'
import { CarImage } from './CarImage'
import { CarSpecs } from './CarSpecs'

export function CarCard({ car, language, messages, onOpen }) {
  const name = `${car.brand} ${car.model}`

  return (
    <article className="car-card">
      <div className="car-media">
        <CarImage car={car} messages={messages} />
        <span className="expand-mark" aria-hidden="true"><Expand size={17} /></span>
      </div>
      <div className="car-content">
        <h3>
          <button
            type="button"
            className="card-trigger"
            aria-haspopup="dialog"
            aria-label={interpolate(messages.details, { name })}
            onClick={(event) => onOpen(car, event.currentTarget)}
          >
            {name}
          </button>
        </h3>
        <CarSpecs car={car} language={language} messages={messages} />
        <CarActions car={car} messages={messages} />
      </div>
    </article>
  )
}
