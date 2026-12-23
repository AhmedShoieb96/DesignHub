import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import ProjectCard from '../components/ProjectCard'
import CtaBand from '../sections/CtaBand'
import { useLanguage } from '../i18n/LanguageContext'
import { SITE_URL } from '../data/site'
import { useContent } from '../content/ContentContext'
import { CATEGORIES } from '../content/defaults'

export default function Portfolio() {
  const { t, L } = useLanguage()
  const { projects, images } = useContent()
  const heroImg = images.portfolioHero
  const [params, setParams] = useSearchParams()
  const cat = CATEGORIES.includes(params.get('cat')) ? params.get('cat') : 'all'
  const list = cat === 'all' ? projects : projects.filter((p) => p.category === cat)
  const count = (c) => (c === 'all' ? projects.length : projects.filter((p) => p.category === c).length)

  const select = (c) => {
    setParams(c === 'all' ? {} : { cat: c }, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <Seo
        title={t('seo.portfolio')}
        description={t('seo.portfolioDesc')}
        path='/portfolio'
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Design Hub Portfolio',
          url: `${SITE_URL}/portfolio`,
          hasPart: projects.map((p) => ({ '@type': 'CreativeWork', name: p.title.en, url: `${SITE_URL}/portfolio/${p.slug}` })),
        }}
      />
      <PageHero image={heroImg} eyebrow='OUR WORK' title={t('portfolio.title')} lead={t('portfolio.lead')} crumbs={[{ label: t('nav.portfolio') }]} />

      <section className='section portfolio'>
        <div className='container'>
          <div className='portfolio__bar'>
            <div className='chips chips--scroll' role='tablist' aria-label={t('portfolio.title')}>
              {['all', ...CATEGORIES].map((c) => (
                <button
                  key={c}
                  type='button'
                  role='tab'
                  aria-selected={cat === c}
                  className={`chip ${cat === c ? 'is-active' : ''}`}
                  onClick={() => select(c)}
                >
                  {t(`categories.${c}`)} <span className='chip__count' dir='ltr'>{count(c)}</span>
                </button>
              ))}
            </div>
            <p className='portfolio__count' aria-live='polite'>{t('portfolio.count', { n: list.length })}</p>
          </div>

          {list.length ? (
            <div className='projects-grid projects-grid--portfolio' key={cat}>
              {list.map((p, i) => (
                <ProjectCard key={p.slug} project={p} className={`reveal ${i % 7 === 0 ? 'project-card--wide' : ''}`} />
              ))}
            </div>
          ) : (
            <p className='empty'>{t('portfolio.empty')}</p>
          )}
          <noscript>
            <ul>{projects.map((p) => <li key={p.slug}><a href={`/portfolio/${p.slug}`}>{L(p.title)}</a></li>)}</ul>
          </noscript>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
