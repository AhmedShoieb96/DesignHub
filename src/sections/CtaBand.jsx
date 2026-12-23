import { Link } from 'react-router-dom'
import { ArrowLeft, Phone } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useContent } from '../content/ContentContext'
import { LogoMark } from '../components/Logo'

export default function CtaBand() {
  const { t } = useLanguage()
  const { contact } = useContent()
  return (
    <section className='cta-band'>
      <div className='container'>
        <div className='cta-band__box reveal'>
          <LogoMark mono className='cta-band__mark' />
          <div>
            <h2 className='cta-band__title'>{t('cta.bandTitle')}</h2>
            <p className='cta-band__body'>{t('cta.bandBody')}</p>
          </div>
          <div className='cta-band__actions'>
            <Link to='/contact' className='btn btn--white btn--lg'>
              {t('common.startProject')} <ArrowLeft size={18} className='flip-ltr' aria-hidden='true' />
            </Link>
            <a href={contact.phoneHref} className='btn btn--ghost-light btn--lg' dir='ltr'>
              <Phone size={18} aria-hidden='true' /> {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
