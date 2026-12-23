import { useEffect, useRef, useState } from 'react'
import { Gem, Lightbulb, Handshake, Calculator, Box, CalendarCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import ProcessSection from '../sections/ProcessSection'
import CtaBand from '../sections/CtaBand'
import { LogoMark } from '../components/Logo'
import { useLanguage } from '../i18n/LanguageContext'
import { SITE_URL } from '../data/site'
import { useContent } from '../content/ContentContext'

function Counter({ to, prefix = '', suffix = '', plain = false }) {
  const ref = useRef(null)
  const [val, setVal] = useState(plain ? to : 0)
  useEffect(() => {
    if (plain) return
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1400)
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to, plain])
  return <span ref={ref} dir='ltr'>{prefix}{val}{suffix}</span>
}

export default function About() {
  const { t, L } = useLanguage()
  const { founders, images, services } = useContent()
  const { aboutHero: heroImg, team: teamImg, about: aboutImg } = images
  const values = [
    { icon: Gem, k: 'v1' },
    { icon: Lightbulb, k: 'v2' },
    { icon: Handshake, k: 'v3' },
    { icon: Calculator, k: 'v4' },
    { icon: Box, k: 'v5' },
    { icon: CalendarCheck, k: 'v6' },
  ]

  return (
    <>
      <Seo
        title={t('seo.about')}
        description={t('seo.aboutDesc')}
        path='/about'
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: `${SITE_URL}/about`,
          mainEntity: { '@id': `${SITE_URL}/#organization` },
        }}
      />
      <PageHero image={heroImg} eyebrow='ABOUT DESIGN HUB' title={t('about.title')} lead={t('about.lead')} crumbs={[{ label: t('nav.about') }]} />

      <section className='section story'>
        <div className='container story__grid'>
          <div className='story__media reveal'>
            <img className='story__main' src={teamImg} alt={t('about.teamCaption')} loading='lazy' />
            <img className='story__float' src={aboutImg} alt='' loading='lazy' />
            <span className='story__badge'><LogoMark mono /> <span dir='ltr'>Since 2020</span></span>
          </div>
          <div className='story__copy reveal'>
            <p className='eyebrow'>OUR STORY</p>
            <h2 className='story__title'>{t('about.storyTitle')}</h2>
            <p>{t('about.story1')}</p>
            <p>{t('about.story2')}</p>
          </div>
        </div>
      </section>

      <section className='stats'>
        <div className='container stats__grid'>
          <div className='stat reveal'><strong><Counter to={150} suffix='+' /></strong><span>{t('about.stat1')}</span></div>
          <div className='stat reveal'><strong><Counter to={2020} plain /></strong><span>{t('about.stat2')}</span></div>
          <div className='stat reveal'><strong><Counter to={3} /></strong><span>{t('about.stat3')}</span></div>
          <div className='stat reveal'><strong><Counter to={services.length} /></strong><span>{t('about.stat4')}</span></div>
        </div>
      </section>

      <section className='section values'>
        <div className='container'>
          <SectionTitle eyebrow='WHY US' title={t('about.valuesTitle')} />
          <div className='values__grid'>
            {values.map(({ icon: Icon, k }) => (
              <article key={k} className='value-card reveal'>
                <span className='value-card__icon'><Icon size={26} strokeWidth={1.5} aria-hidden='true' /></span>
                <h3>{t(`about.${k}t`)}</h3>
                <p>{t(`about.${k}b`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='section founders'>
        <div className='container'>
          <SectionTitle eyebrow='FOUNDERS' title={t('about.foundersTitle')} />
          <ul className='founders__grid'>
            {founders.map((f, i) => (
              <li key={i} className='founder reveal'>
                {f.photo ? (
                  <img className='founder__avatar founder__avatar--photo' src={f.photo} alt={L(f.name)} loading='lazy' />
                ) : (
                  <span className='founder__avatar' dir='ltr'>{f.initials}</span>
                )}
                <h3>{L(f.name)}</h3>
                <p>{L(f.role) || t('about.founderRole')}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSection className='process--tinted' />
      <CtaBand />
    </>
  )
}
