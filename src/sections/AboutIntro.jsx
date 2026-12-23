import { Link } from 'react-router-dom'
import { ArrowLeft, Gem, Lightbulb, Handshake } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { LogoMark } from '../components/Logo'
import { useContent } from '../content/ContentContext'

export default function AboutIntro() {
  const { t } = useLanguage()
  const aboutImg = useContent().images.about
  const features = [
    { icon: Gem, text: t('aboutIntro.f1') },
    { icon: Lightbulb, text: t('aboutIntro.f2') },
    { icon: Handshake, text: t('aboutIntro.f3') },
  ]

  return (
    <section id='about-intro' className='about-intro'>
      <LogoMark mono className='about-intro__watermark' />
      <div className='container about-intro__grid'>
        <div className='about-intro__media reveal'>
          <span className='about-intro__block' aria-hidden='true' />
          <img src={aboutImg} alt='' loading='lazy' />
        </div>

        <div className='about-intro__copy reveal'>
          <p className='eyebrow'>ABOUT DESIGN HUB</p>
          <h2 className='about-intro__title'>{t('aboutIntro.title')}</h2>
          <p className='about-intro__body'>{t('aboutIntro.body')}</p>
          <Link to='/about' className='link-arrow'>
            {t('common.learnMore')} <ArrowLeft size={16} className='flip-ltr' aria-hidden='true' />
          </Link>
        </div>

        <ul className='about-intro__features reveal'>
          {features.map(({ icon: Icon, text }) => (
            <li key={text}>
              <Icon size={40} strokeWidth={1.4} aria-hidden='true' />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
