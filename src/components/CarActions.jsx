import { MessageCircle, Play } from 'lucide-react'
import { contacts } from '../config/contacts'

export function CarActions({ car, messages }) {
  return (
    <div className="car-actions">
      {car.videoUrl?.trim() && (
        <a className="car-action video-action" href={car.videoUrl.trim()} target="_blank" rel="noopener noreferrer">
          <Play size={15} aria-hidden="true" />
          {messages.video}
        </a>
      )}
      <a className="car-action contact-action" href={contacts.instagram} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={16} aria-hidden="true" />
        {messages.contact}
      </a>
    </div>
  )
}
