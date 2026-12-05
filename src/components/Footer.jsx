import { Facebook, Instagram, XIcon, Youtube } from './Icons.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'
import './Footer.css'

const socials = [
  { label: 'Instagram', Icon: Instagram },
  { label: 'Facebook', Icon: Facebook },
  { label: 'X', Icon: XIcon },
  { label: 'YouTube', Icon: Youtube },
]

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className="footer">
      <p className="footer-about">{t('footer.about')}</p>

      <div className="footer-contact">
        <a href="mailto:kwassidkp@gmail.com">kwassidkp@gmail.com</a>
        <span aria-hidden="true">·</span>
        <a href="tel:+22890180000">+228 90180000</a>
      </div>

      <ul className="footer-socials">
        {socials.map(({ label, Icon }) => (
          <li key={label}>
            {/* Placeholder links: replace "#" with the real profile URLs later */}
            <a href="#" aria-label={label} onClick={(e) => e.preventDefault()}>
              <Icon />
            </a>
          </li>
        ))}
      </ul>

      <small className="footer-copy">© {new Date().getFullYear()} HoddyTrade</small>
    </footer>
  )
}
