import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { SOCIAL_ICONS } from '../components/SocialIcons'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import CtaBand from '../sections/CtaBand'
import { useLanguage } from '../i18n/LanguageContext'
import { SITE_URL } from '../data/site'
import { useContent } from '../content/ContentContext'

const ICONS = Object.fromEntries(Object.entries(SOCIAL_ICONS).filter(([k]) => k !== 'whatsapp'))

export default function Videos() {
  const { t, L } = useLanguage()
  const { getProject, social, images, settings } = useContent()
  const stad = getProject('stad-apartment')
  const heroImg = images.videosHero
  const { src: REEL_SRC, poster } = settings.video
  const abs = (u) => (u.startsWith('http') ? u : `${SITE_URL}${u}`)

  return (
    <>
      <Seo
        title={t('seo.videos')}
        description={t('seo.videosDesc')}
        path='/videos'
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Stad Apartment — Design Hub',
          description: t('videos.featuredBody'),
          thumbnailUrl: abs(poster),
          contentUrl: abs(REEL_SRC),
          uploadDate: '2025-05-21',
          duration: 'PT1M46S',
        }}
      />
      <PageHero image={heroImg} eyebrow='VIDEOS' title={t('videos.title')} lead={t('videos.lead')} crumbs={[{ label: t('nav.videos') }]} />

      <section className='section'>
        <div className='container video-feature'>
          <div className='video-feature__player reveal'>
            <video src={REEL_SRC} poster={poster} controls playsInline preload='none' />
          </div>
          <div className='video-feature__copy reveal'>
            <p className='eyebrow'>FEATURED</p>
            <h2 className='video-feature__title'>{t('videos.featuredTitle')}</h2>
            <p className='lead'>{t('videos.featuredBody')}</p>
            {stad && (
              <Link to={`/portfolio/${stad.slug}`} className='btn btn--outline'>
                {t('common.viewProject')} <ArrowLeft size={18} className='flip-ltr' aria-hidden='true' />
              </Link>
            )}
          </div>
        </div>

        {stad && (
          <div className='container'>
            <h3 className='video-stills__title'>{t('videos.stills')}</h3>
            <div className='video-stills'>
              {stad.images.map((img, i) => (
                <Link key={img.src} to={`/portfolio/${stad.slug}`} className='video-stills__item reveal'>
                  <img src={img.thumb} alt={`${L(stad.title)} — ${i + 1}`} loading='lazy' />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className='section section--tinted'>
        <div className='container'>
          <SectionTitle eyebrow='FOLLOW US' title={t('videos.moreTitle')} />
          <p className='center-lead'>{t('videos.moreBody')}</p>
          <div className='social-cards'>
            {social.filter((s) => ICONS[s.id]).map((s) => {
              const Icon = ICONS[s.id]
              return (
                <a key={s.id} href={s.href} target='_blank' rel='noopener noreferrer' className={`social-card social-card--${s.id} reveal`}>
                  <Icon aria-hidden='true' />
                  <span>{s.label}</span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
