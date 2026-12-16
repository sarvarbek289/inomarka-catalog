import { Instagram, Send } from 'lucide-react'
import { contacts, telegramAvailable } from '../config/contacts'
import { interpolate } from '../i18n'
import { Brand } from './Brand'

export function Footer({ messages }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Brand messages={messages} />
        <div className="footer-links">
          <a href={contacts.instagram} target="_blank" rel="noopener noreferrer">
            <Instagram size={17} aria-hidden="true" /> {messages.instagram}
          </a>
          {telegramAvailable ? (
            <a href={contacts.telegram} target="_blank" rel="noopener noreferrer">
              <Send size={17} aria-hidden="true" /> {messages.telegram}
            </a>
          ) : (
            <span title={messages.telegramPending}>
              <Send size={17} aria-hidden="true" /> {messages.telegram}
              <span className="sr-only"> {messages.telegramPending}</span>
            </span>
          )}
        </div>
        <small>{interpolate(messages.copyright, { year: new Date().getFullYear() })}</small>
      </div>
    </footer>
  )
}
