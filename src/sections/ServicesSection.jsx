import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import SectionTitle from '../components/SectionTitle'
import { useContent } from '../content/ContentContext'
import { iconFor } from '../content/icons'

export function ServiceCard({ service, className = '' }) {
  const { L } = useLanguage()
  const Icon = iconFor(service.icon)
  return (
    <Link to={`/services/${service.slug}`} className={`service-card reveal ${className}`}>
      <div className='service-card__media'>
        <img src={service.image} alt='' loading='lazy' decoding='async' />
      </div>
      <div className='service-card__body'>
        <span className='service-card__icon'><Icon size={26} strokeWidth={1.6} aria-hidden='true' /></span>
        <h3 className='service-card__title'>{L(service.title)}</h3>
        <p className='service-card__tag'>{L(service.tagline)}</p>
      </div>
    </Link>
  )
}

export default function ServicesSection() {
  const { t } = useLanguage()
  const { services } = useContent()
  return (
    <section className='section services-section'>
      <div className='container'>
        <SectionTitle eyebrow='OUR SERVICES' title={t('servicesSection.title')} />
        <div className='services-grid'>
          {services.filter((s) => s.home).map((s) => <ServiceCard key={s.slug} service={s} />)}
        </div>
      </div>
    </section>
  )
}
