import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import ProcessSection from '../sections/ProcessSection'
import CtaBand from '../sections/CtaBand'
import { ServiceCard } from '../sections/ServicesSection'
import { useLanguage } from '../i18n/LanguageContext'
import { SITE_URL } from '../data/site'
import { useContent } from '../content/ContentContext'
import { iconFor } from '../content/icons'

export default function ServiceDetail() {
  const { slug } = useParams()
  const { t, L } = useLanguage()
  const { getService, services, projectsIn, featuredProjects, contact } = useContent()
  const service = getService(slug)
  if (!service) return <Navigate to='/services' replace />

  const related = (service.categories === 'all' ? featuredProjects : projectsIn(service.categories)).slice(0, 6)
  const others = services.filter((s) => s.slug !== slug).slice(0, 3)
  const Icon = iconFor(service.icon)
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`${t('contactPage.waIntro')} — ${L(service.title)}`)}`

  return (
    <>
      <Seo
        title={L(service.title)}
        description={L(service.intro)}
        path={`/services/${slug}`}
        image={service.image}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title.en,
          serviceType: service.title.en,
          description: service.intro.en,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'Egypt' },
          url: `${SITE_URL}/services/${slug}`,
        }}
      />
      <PageHero
        image={service.image}
        eyebrow='OUR SERVICES'
        title={L(service.title)}
        lead={L(service.tagline)}
        crumbs={[{ label: t('nav.services'), to: '/services' }, { label: L(service.title) }]}
      />

      <section className='section'>
        <div className='container svc-detail'>
          <div className='svc-detail__copy reveal'>
            <span className='service-card__icon service-card__icon--lg'><Icon size={30} strokeWidth={1.5} aria-hidden='true' /></span>
            <p className='lead'>{L(service.intro)}</p>
            <div className='svc-detail__actions'>
              <a href={wa} target='_blank' rel='noopener noreferrer' className='btn btn--primary btn--lg'>
                <MessageCircle size={18} aria-hidden='true' /> {t('servicesPage.ask')}
              </a>
              <Link to='/portfolio' className='btn btn--outline btn--lg'>
                {t('common.exploreWork')} <ArrowLeft size={18} className='flip-ltr' aria-hidden='true' />
              </Link>
            </div>
          </div>
          <aside className='svc-detail__box reveal'>
            <h2 className='svc-detail__box-title'>{t('servicesPage.includes')}</h2>
            <ul className='checklist'>
              {L(service.includes).map((x) => <li key={x}>{x}</li>)}
            </ul>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className='section section--tinted'>
          <div className='container'>
            <SectionTitle eyebrow='RELATED WORK' title={t('servicesPage.related')} />
            <div className='projects-grid'>
              {related.map((p) => <ProjectCard key={p.slug} project={p} className='reveal' />)}
            </div>
          </div>
        </section>
      )}

      <ProcessSection />

      <section className='section section--tinted'>
        <div className='container'>
          <SectionTitle eyebrow='MORE SERVICES' title={t('servicesPage.other')} />
          <div className='services-grid services-grid--3'>
            {others.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
