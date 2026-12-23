import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import Header from './Header'
import Footer from './Footer'
import { useContent } from '../content/ContentContext'
import { useLanguage } from '../i18n/LanguageContext'
import useReveal from '../hooks/useReveal'

export default function Layout() {
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const { contact } = useContent()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  useReveal(pathname)

  // The WhatsApp button appears once the visitor scrolls past the first screen.
  const [showFab, setShowFab] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowFab(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Header />
      <main id='main' tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <a
        className={`fab-whatsapp ${showFab ? 'is-visible' : ''}`}
        href={`https://wa.me/${contact.whatsapp}`}
        target='_blank'
        rel='noopener noreferrer'
        aria-label={t('common.whatsapp')}
      >
        <FaWhatsapp aria-hidden='true' />
      </a>
    </>
  )
}
