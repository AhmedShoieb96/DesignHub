import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Maximize2, Layers, Palette, ClipboardList, Images } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import Lightbox from '../components/Lightbox'
import CtaBand from '../sections/CtaBand'
import { useLanguage } from '../i18n/LanguageContext'
import { useContent } from '../content/ContentContext'
import { SITE_URL } from '../data/site'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t, L } = useLanguage()
  const [box, setBox] = useState(null)
  const { projects, getProject } = useContent()
  const project = getProject(slug)
  if (!project) return <Navigate to='/portfolio' replace />

  const idx = projects.indexOf(project)
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const related = projects.filter((p) => p.category === project.category && p.slug !== slug).slice(0, 3)
  const title = L(project.title)

  return (
    <>
      <Seo
        title={title}
        description={L(project.summary)}
        path={`/portfolio/${slug}`}
        image={project.cover.src}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title.en,
          description: project.summary.en,
          url: `${SITE_URL}/portfolio/${slug}`,
          image: project.images.map((i) => (i.src.startsWith('http') ? i.src : `${SITE_URL}${i.src}`)),
          creator: { '@id': `${SITE_URL}/#organization` },
        }}
      />
      <PageHero
        tall
        image={project.cover.src}
        eyebrow={t(`categories.${project.category}`).toUpperCase()}
        title={title}
        lead={L(project.summary)}
        crumbs={[{ label: t('nav.portfolio'), to: '/portfolio' }, { label: title }]}
      />

      <section className='section project'>
        <div className='container project__grid'>
          <div className='project__about reveal'>
            <p className='eyebrow'>PROJECT</p>
            <h2 className='project__h'>{t('project.about')}</h2>
            <p className='lead'>{L(project.body)}</p>
          </div>
          <dl className='project__facts reveal'>
            <div><dt><Layers size={18} aria-hidden='true' />{t('project.category')}</dt><dd><Link to={`/portfolio?cat=${project.category}`}>{t(`categories.${project.category}`)}</Link></dd></div>
            <div><dt><Palette size={18} aria-hidden='true' />{t('project.style')}</dt><dd>{L(project.style)}</dd></div>
            <div><dt><ClipboardList size={18} aria-hidden='true' />{t('project.scope')}</dt><dd>{L(project.scope)}</dd></div>
            <div><dt><Images size={18} aria-hidden='true' />{t('project.gallery')}</dt><dd><span dir='ltr'>{project.images.length}</span> {t('common.images')}</dd></div>
          </dl>
        </div>

        <div className='container'>
          <div className='gallery'>
            {project.images.map((img, i) => (
              <button key={img.src} type='button' className='gallery__item reveal' onClick={() => setBox(i)} aria-label={`${title} — ${i + 1}`}>
                <img src={img.thumb} alt={`${title} — ${i + 1}`} loading={i < 3 ? 'eager' : 'lazy'} decoding='async' />
                <span className='gallery__zoom' aria-hidden='true'><Maximize2 size={18} /></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <nav className='project-nav' aria-label='Projects'>
        <Link to={`/portfolio/${prev.slug}`} className='project-nav__link project-nav__link--prev'>
          <img src={prev.cover.thumb} alt='' loading='lazy' />
          <span>
            <small><ArrowRight size={14} className='flip-ltr' aria-hidden='true' /> {t('project.prevProject')}</small>
            <strong>{L(prev.title)}</strong>
          </span>
        </Link>
        <Link to='/portfolio' className='project-nav__all' aria-label={t('project.back')}>
          <span className='project-nav__dots' aria-hidden='true'><i /><i /><i /><i /></span>
          {t('project.back')}
        </Link>
        <Link to={`/portfolio/${next.slug}`} className='project-nav__link project-nav__link--next'>
          <span>
            <small>{t('project.nextProject')} <ArrowLeft size={14} className='flip-ltr' aria-hidden='true' /></small>
            <strong>{L(next.title)}</strong>
          </span>
          <img src={next.cover.thumb} alt='' loading='lazy' />
        </Link>
      </nav>

      {related.length > 0 && (
        <section className='section section--tinted'>
          <div className='container'>
            <SectionTitle eyebrow='RELATED' title={t('project.related')} />
            <div className='projects-grid'>
              {related.map((p) => <ProjectCard key={p.slug} project={p} className='reveal' />)}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
      <Lightbox images={project.images} index={box} onIndex={setBox} onClose={() => setBox(null)} alt={title} />
    </>
  )
}
