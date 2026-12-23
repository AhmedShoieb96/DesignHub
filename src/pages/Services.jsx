import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import ProcessSection from '../sections/ProcessSection'
import CtaBand from '../sections/CtaBand'
import { useLanguage } from '../i18n/LanguageContext'
import { useContent } from '../content/ContentContext'
import { iconFor } from '../content/icons'

export default function Services() {
  const { t, L } = useLanguage()
  const { services, images } = useContent()
  const heroImg = images.servicesHero
  return (
    <>
      <Seo title={t('seo.services')} description={t('seo.servicesDesc')} path='/services' />
      <PageHero image={heroImg} eyebrow='OUR SERVICES' title={t('servicesPage.title')} lead={t('servicesPage.lead')} crumbs={[{ label: t('nav.services') }]} />

      <section className='section'>
        <div className='container svc-list'>
          {services.map((s, i) => {
            const Icon = iconFor(s.icon)
            return (
              <article key={s.slug} className='svc-row reveal'>
                <Link to={`/services/${s.slug}`} className='svc-row__media' tabIndex={-1} aria-hidden='true'>
                  <img src={s.image} alt='' loading='lazy' />
                  <span className='svc-row__num' dir='ltr'>0{i + 1}</span>
                </Link>
                <div className='svc-row__body'>
                  <span className='service-card__icon'><Icon size={26} strokeWidth={1.6} aria-hidden='true' /></span>
                  <h2 className='svc-row__title'>{L(s.title)}</h2>
                  <p className='svc-row__tag'>{L(s.tagline)}</p>
                  <p className='svc-row__intro'>{L(s.intro)}</p>
                  <ul className='checklist checklist--compact'>
                    {L(s.includes).slice(0, 4).map((x) => <li key={x}>{x}</li>)}
                  </ul>
                  <Link to={`/services/${s.slug}`} className='btn btn--outline'>
                    {t('common.viewDetails')} <ArrowLeft size={18} className='flip-ltr' aria-hidden='true' />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <ProcessSection className='process--tinted' />
      <CtaBand />
    </>
  )
}
