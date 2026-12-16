import { CalendarDays, Gauge, Palette, Fuel, Cog, Cylinder, CarFront } from 'lucide-react'

const fields = {
  year: CalendarDays,
  mileage: Gauge,
  color: Palette,
  fuel: Fuel,
  gearbox: Cog,
  engineVolume: Cylinder,
  bodyType: CarFront,
}

export function CarSpecs({ car, language, messages }) {
  const number = new Intl.NumberFormat(language)
  const engine = new Intl.NumberFormat(language, { minimumFractionDigits: 1 })

  function format(key) {
    const value = car[key]
    if (key === 'mileage') {
      const distance = language === 'uz'
        ? number.formatToParts(value).map(({ type, value: part }) => type === 'group' ? '\u00a0' : part).join('')
        : number.format(value)
      return `${distance} ${messages.km}`
    }
    if (key === 'engineVolume' && Number.isFinite(Number(value))) {
      return `${engine.format(Number(value))} ${messages.litre}`
    }
    return Object.hasOwn(messages.values, value) ? messages.values[value] : value
  }

  return (
    <dl className="car-specs">
      {Object.entries(fields).map(([key, Icon]) => (
        <div className="car-spec" key={key}>
          <Icon size={16} strokeWidth={1.65} aria-hidden="true" />
          <div>
            <dt>{messages.specs[key]}</dt>
            <dd>{format(key)}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
