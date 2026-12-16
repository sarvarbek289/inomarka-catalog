import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { CarActions } from './CarActions'
import { CarImage } from './CarImage'
import { CarSpecs } from './CarSpecs'

export function CarModal({ car, language, messages, onClose }) {
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const backdropPressed = useRef(false)

  useEffect(() => {
    const element = dialog.current
    const previousOverflow = document.body.style.overflow
    element.showModal()
    closeButton.current.focus()
    document.body.style.overflow = 'hidden'

    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className="car-modal"
      aria-labelledby="car-modal-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onPointerDown={(event) => {
        backdropPressed.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && backdropPressed.current) onClose()
        backdropPressed.current = false
      }}
    >
      <div className="modal-panel">
        <div className="modal-media">
          <CarImage car={car} messages={messages} eager />
          <button className="modal-close icon-link" ref={closeButton} type="button" onClick={onClose} aria-label={messages.close}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <div className="modal-content">
          <h2 id="car-modal-title">{car.brand} {car.model}</h2>
          <CarSpecs car={car} language={language} messages={messages} />
          <CarActions car={car} messages={messages} />
        </div>
      </div>
    </dialog>
  )
}
