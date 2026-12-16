import { languages } from '../i18n'

export function LanguageSwitcher({ language, setLanguage, messages }) {
  return (
    <div className="language-picker" role="group" aria-label={messages.language}>
      {languages.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={option === language}
          onClick={() => setLanguage(option)}
        >
          {messages.languages[option]}
        </button>
      ))}
    </div>
  )
}
