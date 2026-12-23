import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Mouse } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useContent } from '../content/ContentContext'
const INTERVAL = 6500

export default function Hero() {
  const { t } = useLanguage()
  const SLIDES = useContent().images.heroSlides
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setI((x) => (x + 1) % SLIDES.length), INTERVAL)
    return () => clearTimeout(id)
  }, [i, paused, SLIDES.length])

  return (
    <section
      className='hero'
      aria-roledescription='carousel'
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className='hero__slides'>
        {SLIDES.map((src, n) => (
          <img
            key={src}
            src={src}
            alt=''
            className={`hero__slide ${n === i ? 'is-active' : ''}`}
            fetchPriority={n === 0 ? 'high' : 'low'}
            loading={n === 0 ? 'eager' : 'lazy'}
            decoding='async'
          />
        ))}
      </div>
      <div className='hero__shade' aria-hidden='true' />

      <div className='container hero__inner'>
        <div className='hero__copy'>
          <h1 className='hero__title'>
            <span>{t('hero.title1')}</span>
            <span>{t('hero.title2')}</span>
          </h1>
          <p className='hero__sub' lang={t('hero.sub').match(/[a-z]/i) ? 'en' : 'ar'}>{t('hero.sub')}</p>
          <Link to='/portfolio' className='btn btn--primary btn--lg'>
            {t('common.exploreWork')} <ArrowLeft size={18} className='flip-ltr' aria-hidden='true' />
          </Link>
        </div>
      </div>

      <a href='#about-intro' className='hero__scroll'>
        <Mouse size={20} aria-hidden='true' /> <span>{t('common.scrollDown')}</span>
      </a>

      <button
        type='button'
        className='hero__next'
        onClick={() => setI((x) => (x + 1) % SLIDES.length)}
        aria-label={t('common.next')}
      >
        <ArrowRight size={20} />
      </button>

      <div className='hero__dots' role='tablist'>
        {SLIDES.map((_, n) => (
          <button
            key={n}
            type='button'
            role='tab'
            aria-selected={n === i}
            aria-label={`${n + 1} / ${SLIDES.length}`}
            className={n === i ? 'is-active' : ''}
            onClick={() => setI(n)}
          />
        ))}
      </div>
    </section>
  )
}
