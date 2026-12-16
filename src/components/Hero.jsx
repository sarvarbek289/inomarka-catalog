import { MoveDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const motionPreference = '(prefers-reduced-motion: reduce)'
const imagePath = import.meta.env.BASE_URL + 'images/'

function useHeroScroll(hero) {
  const [motion, setMotion] = useState(() => !window.matchMedia(motionPreference).matches)

  useEffect(() => {
    const preference = window.matchMedia(motionPreference)
    const update = () => setMotion(!preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!motion) return

    const section = hero.current
    let frame = null
    let previousProgress

    function update() {
      frame = null
      const { top, height } = section.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (64 - top) / (height * 0.78)))
      if (progress !== previousProgress) {
        section.style.setProperty('--hero-scroll', progress.toFixed(4))
        previousProgress = progress
      }
    }

    function schedule() {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== null) cancelAnimationFrame(frame)
      section.style.removeProperty('--hero-scroll')
    }
  }, [hero, motion])

  return motion
}

export function Hero({ messages }) {
  const hero = useRef(null)
  const motion = useHeroScroll(hero)
  const [layersReady, setLayersReady] = useState(false)

  function revealLayers(event) {
    const images = event.currentTarget.querySelectorAll('img')
    if ([...images].every((image) => image.complete && image.naturalWidth > 0)) {
      setLayersReady(true)
    }
  }

  return (
    <section className="hero" ref={hero} aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <img className="hero-image hero-still" src={imagePath + 'hero.webp'} alt="" fetchPriority="high" />
        {motion && (
          <div className={layersReady ? 'hero-layers is-ready' : 'hero-layers'} onLoad={revealLayers}>
            <img className="hero-image hero-backdrop" src={imagePath + 'hero-studio.webp'} alt="" />
            <div className="hero-vehicle">
              <div className="hero-vehicle-shadow" />
              <img className="hero-image" src={imagePath + 'hero-vehicle.webp'} alt="" />
            </div>
            <div className="hero-light" />
          </div>
        )}
      </div>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">{messages.heroEyebrow}</p>
          <h1 id="hero-title">{messages.heroTitle}<span>{messages.heroAccent}</span></h1>
          <p className="hero-description">{messages.heroDescription}</p>
          <a className="primary-button" href="#catalog">
            {messages.heroAction}
            <MoveDown size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
