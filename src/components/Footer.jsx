import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import Logo from './Logo'
import SocialIcons from './SocialIcons'
import { useLanguage } from '../i18n/LanguageContext'
import { useContent } from '../content/ContentContext'

export default function Footer() {
  const { t, L } = useLanguage()
  const { contact, services } = useContent()
  const year = new Date().getFullYear()

  return (
    <footer className='footer'>
      <div className='container footer__top'>
        <div className='footer__brand'>
          <Link to='/' aria-label='Design Hub'>
            <Logo mono />
          </Link>
          <p className='footer__tagline'>{t('footer.tagline')}</p>
          <SocialIcons />
        </div>

        <div className='footer__col'>
          <h2 className='footer__title'>{t('nav.services')}</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link to={`/services/${s.slug}`}>{L(s.title)}</Link></li>
            ))}
          </ul>
        </div>

        <div className='footer__col'>
          <h2 className='footer__title'>Design Hub</h2>
          <ul>
            <li><Link to='/about'>{t('nav.about')}</Link></li>
            <li><Link to='/portfolio'>{t('nav.portfolio')}</Link></li>
            <li><Link to='/videos'>{t('nav.videos')}</Link></li>
            <li><Link to='/contact'>{t('nav.contact')}</Link></li>
          </ul>
        </div>

        <div className='footer__col footer__col--contact'>
          <h2 className='footer__title'>{t('nav.contact')}</h2>
          <ul>
            <li><Phone size={16} aria-hidden='true' /><a href={contact.phoneHref} dir='ltr'>{contact.phone}</a></li>
            <li><Mail size={16} aria-hidden='true' /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><MapPin size={16} aria-hidden='true' /><a href={contact.mapsHref} target='_blank' rel='noopener noreferrer'>{L(contact.address)}</a></li>
          </ul>
        </div>
      </div>

      <div className='footer__bottom'>
        <div className='container footer__bottom-inner'>
          <nav className='footer__links' aria-label='Footer'>
            <Link to='/'>{t('nav.home')}</Link>
            <Link to='/about'>{t('nav.about')}</Link>
            <Link to='/services'>{t('nav.services')}</Link>
            <Link to='/portfolio'>{t('nav.portfolio')}</Link>
            <Link to='/videos'>{t('nav.videos')}</Link>
            <Link to='/contact'>{t('nav.contact')}</Link>
          </nav>
          <p className='footer__copy'>{t('footer.rights', { year })}</p>
        </div>
      </div>
    </footer>
  )
}
