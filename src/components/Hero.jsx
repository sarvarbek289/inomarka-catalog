import { MoveDown } from 'lucide-react'

export function Hero({ messages }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero-image" src={import.meta.env.BASE_URL + 'images/hero.webp'} alt="" fetchPriority="high" />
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
