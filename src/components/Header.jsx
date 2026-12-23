import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'
import Logo from './Logo'
import SocialIcons from './SocialIcons'
import { useLanguage } from '../i18n/LanguageContext'
import { useContent } from '../content/ContentContext'

const LINKS = [
  { to: '/', key: 'home', end: true },
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/portfolio', key: 'portfolio' },
  { to: '/videos', key: 'videos' },
  { to: '/contact', key: 'contact' },
]

export function LangSwitch({ className = '' }) {
  const { lang, setLang } = useLanguage()
  return (
    <div className={`lang-switch ${className}`} role='group' aria-label='Language'>
      <button type='button' className={lang === 'ar' ? 'is-active' : ''} onClick={() => setLang('ar')} lang='ar'>
        العربية
      </button>
      <button type='button' className={lang === 'en' ? 'is-active' : ''} onClick={() => setLang('en')} lang='en'>
        EN
      </button>
    </div>
  )
}

export default function Header() {
  const { t } = useLanguage()
  const { contact } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <a href='#main' className='skip-link'>{t('nav.skip')}</a>
      <header className={`header ${scrolled || open ? 'header--solid' : ''}`}>
        <div className='container header__inner'>
          <Link to='/' className='header__brand' aria-label='Design Hub'>
            <Logo />
          </Link>

          <nav className='header__nav' aria-label='Primary'>
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className='header__link'>
                {t(`nav.${l.key}`)}
              </NavLink>
            ))}
          </nav>

          <div className='header__tools'>
            <LangSwitch />
            <button
              type='button'
              className={`burger ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={open}
              aria-controls='mobile-menu'
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div id='mobile-menu' className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
        <nav className='drawer__nav' aria-label={t('nav.menu')}>
          {LINKS.map((l, i) => (
            <NavLink key={l.to} to={l.to} end={l.end} className='drawer__link' style={{ '--i': i }}>
              {t(`nav.${l.key}`)}
            </NavLink>
          ))}
        </nav>
        <div className='drawer__foot'>
          <a href={contact.phoneHref} className='btn btn--primary' dir='ltr'>
            <Phone size={18} aria-hidden='true' /> {contact.phone}
          </a>
          <SocialIcons className='social--dark' />
        </div>
      </div>
    </>
  )
}
