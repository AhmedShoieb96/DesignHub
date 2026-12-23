import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo'
import { LogoMark } from '../components/Logo'
import { useLanguage } from '../i18n/LanguageContext'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <section className='not-found'>
      <Seo title={t('notFound.title')} description={t('notFound.body')} path='/404' noindex />
      <LogoMark className='not-found__mark' />
      <p className='not-found__code' dir='ltr'>404</p>
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.body')}</p>
      <div className='not-found__links'>
        <Link to='/' className='btn btn--primary'>{t('notFound.home')} <ArrowLeft size={18} className='flip-ltr' aria-hidden='true' /></Link>
        <Link to='/portfolio' className='btn btn--outline'>{t('nav.portfolio')}</Link>
        <Link to='/services' className='btn btn--outline'>{t('nav.services')}</Link>
        <Link to='/contact' className='btn btn--outline'>{t('nav.contact')}</Link>
      </div>
    </section>
  )
}
