import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { interpolate } from '../i18n'

export function CarImage({ car, messages, eager = false }) {
  const [failedImage, setFailedImage] = useState(null)
  const src = car.image?.startsWith('/') && !car.image.startsWith('//')
    ? import.meta.env.BASE_URL + car.image.slice(1)
    : car.image

  if (!src || failedImage === src) {
    return (
      <div className="car-image-fallback">
        <ImageOff size={26} aria-hidden="true" />
        <span>{messages.imageMissing}</span>
      </div>
    )
  }

  return (
    <img
      className="car-image"
      src={src}
      alt={interpolate(messages.imageAlt, { name: `${car.brand} ${car.model}` })}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailedImage(src)}
    />
  )
}
