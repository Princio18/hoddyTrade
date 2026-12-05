import { Fragment, useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BagIcon, SearchIcon, UserIcon } from './Icons.jsx'
import LogoMark from './LogoMark.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'
import './Navbar.css'

export function Logo({ className = '' }) {
  const { t } = useI18n()
  return (
    <Link to="/" className={`logo ${className}`} aria-label={t('logo.home')}>
      <LogoMark />
    </Link>
  )
}

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="lang-switch" role="group" aria-label={t('lang.switch')}>
      {['fr', 'en'].map((code, index) => (
        <Fragment key={code}>
          {index > 0 && (
            <span className="lang-sep" aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            className={lang === code ? 'is-active' : ''}
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
          >
            {code.toUpperCase()}
          </button>
        </Fragment>
      ))}
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { count } = useCart()
  const { t } = useI18n()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-inner">
        <Logo />

        <nav className="nav-links" aria-label="Main">
          <NavLink to="/new-collection">{t('nav.newCollection')}</NavLink>
          <NavLink to="/heavyweight-fleece">{t('nav.heavyweight')}</NavLink>
        </nav>

        <div className="nav-actions">
          <LanguageSwitch />
          <Link to="/search" aria-label={t('nav.search')}>
            <SearchIcon />
          </Link>
          <Link to="/login" aria-label={t('nav.account')}>
            <UserIcon />
          </Link>
          <Link to="/cart" aria-label={t('nav.bag', { count })} className="bag-link">
            <BagIcon />
            {count > 0 && <span className="bag-count">{count}</span>}
          </Link>
        </div>
      </div>
    </header>
  )
}
