import { Link } from 'react-router-dom'
import { ArrowLeft, Images } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function ProjectCard({ project, className = '' }) {
  const { t, L } = useLanguage()
  return (
    <Link to={`/portfolio/${project.slug}`} className={`project-card ${className}`}>
      <div className='project-card__media'>
        <img src={project.cover.thumb} alt={L(project.title)} loading='lazy' decoding='async' />
        <span className='project-card__count'>
          <Images size={14} aria-hidden='true' /> {project.images.length}
        </span>
      </div>
      <div className='project-card__body'>
        <span className='project-card__cat'>{t(`categories.${project.category}`)}</span>
        <h3 className='project-card__title'>{L(project.title)}</h3>
        <p className='project-card__summary'>{L(project.summary)}</p>
        <span className='project-card__more'>
          {t('common.viewProject')} <ArrowLeft size={16} className='flip-ltr' aria-hidden='true' />
        </span>
      </div>
    </Link>
  )
}
