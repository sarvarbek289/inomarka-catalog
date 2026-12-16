import { Instagram } from 'lucide-react'
import { contacts } from '../config/contacts'
import { Brand } from './Brand'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Header({ language, setLanguage, messages }) {
  return (
    <header className="site-header" id="top">
      <div className="shell header-inner">
        <Brand messages={messages} />
        <nav className="header-nav" aria-label={messages.navigation}>
          <a href="#catalog">{messages.catalog}</a>
        </nav>
        <div className="header-actions">
          <LanguageSwitcher language={language} setLanguage={setLanguage} messages={messages} />
          <a className="icon-link" href={contacts.instagram} target="_blank" rel="noopener noreferrer" aria-label={messages.instagram}>
            <Instagram size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}
