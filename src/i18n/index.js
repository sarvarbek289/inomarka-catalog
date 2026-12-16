import uz from './uz.json'
import ru from './ru.json'
import en from './en.json'

export const translations = { uz, ru, en }
export const languages = Object.keys(translations)

export function interpolate(template, values) {
  return template.replace(/\{(\w+)\}/g, (token, key) => values[key] ?? token)
}

export function resultCount(count, language, messages) {
  const plural = new Intl.PluralRules(language).select(count)
  return interpolate(messages.results[plural] ?? messages.results.other, {
    count: new Intl.NumberFormat(language).format(count),
  })
}
