import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

// Inner-page banner: background photo, title, lead and breadcrumb.
export default function PageHero({ image, eyebrow, title, lead, crumbs = [], children, tall = false }) {
  const { t } = useLanguage()
  return (
    <section className={`page-hero ${tall ? 'page-hero--tall' : ''}`}>
      <img className='page-hero__bg' src={image} alt='' fetchPriority='high' />
      <div className='page-hero__shade' aria-hidden='true' />
      <div className='container page-hero__inner'>
        <nav className='crumbs' aria-label='Breadcrumb'>
          <ol>
            <li><Link to='/'>{t('nav.home')}</Link></li>
            {crumbs.map((c) => (
              <li key={c.label}>
                <ChevronLeft size={14} className='flip-ltr' aria-hidden='true' />
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current='page'>{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className='eyebrow eyebrow--light'>{eyebrow}</p>}
        <h1 className='page-hero__title'>{title}</h1>
        {lead && <p className='page-hero__lead'>{lead}</p>}
        {children}
      </div>
    </section>
  )
}
