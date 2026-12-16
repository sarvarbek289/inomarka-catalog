import { useEffect, useState } from 'react'
import { languages, translations } from '../i18n'

const storageKey = 'inomarka-language'

function initialLanguage() {
  try {
    const saved = window.localStorage.getItem(storageKey)
    return languages.includes(saved) ? saved : 'uz'
  } catch {
    return 'uz'
  }
}

export function useLanguage() {
  const [language, setLanguage] = useState(initialLanguage)
  const messages = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = messages.title
    document.querySelector('meta[name="description"]').content = messages.description
    try {
      window.localStorage.setItem(storageKey, language)
    } catch {
      // The language still works for this visit when storage is unavailable.
    }
  }, [language, messages])

  return { language, setLanguage, messages }
}
