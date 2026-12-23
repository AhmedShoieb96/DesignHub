import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, ArrowLeft } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import VideoModal from '../components/VideoModal'
import { useContent } from '../content/ContentContext'

export default function VideoBanner() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const { images, settings } = useContent()
  const bannerImg = images.videoBanner

  return (
    <section className='video-banner'>
      <img className='video-banner__bg' src={bannerImg} alt='' loading='lazy' />
      <div className='video-banner__panel reveal'>
        <div className='video-banner__copy'>
          <h2 className='video-banner__title'>{t('videoBanner.title')}</h2>
          <p>{t('videoBanner.body')}</p>
          <Link to='/videos' className='link-arrow link-arrow--light'>
            {t('videoBanner.link')} <ArrowLeft size={16} className='flip-ltr' aria-hidden='true' />
          </Link>
        </div>
        <button type='button' className='play-btn' onClick={() => setOpen(true)} aria-label={t('common.play')}>
          <Play size={30} fill='currentColor' aria-hidden='true' />
        </button>
      </div>
      <VideoModal open={open} onClose={() => setOpen(false)} src={settings.video.src} poster={settings.video.poster} title={t('videos.featuredTitle')} />
    </section>
  )
}
