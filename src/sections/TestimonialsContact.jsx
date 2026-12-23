import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Quote } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useContent } from '../content/ContentContext'

export default function TestimonialsContact() {
  const { t, L } = useLanguage()
  const { testimonials, images } = useContent()
  const { lounge, blueprint } = images
  const [i, setI] = useState(0)

  useEffect(() => {
    if (testimonials.length < 2) return
    const id = setTimeout(() => setI((x) => (x + 1) % testimonials.length), 7000)
    return () => clearTimeout(id)
  }, [i, testimonials.length])

  const item = testimonials[i % Math.max(testimonials.length, 1)]

  return (
    <section className='tc'>
      <div className='tc__cta'>
        <img className='tc__blueprint' src={blueprint} alt='' loading='lazy' />
        <div className='tc__cta-inner reveal'>
          <h2 className='tc__cta-title'>{t('cta.title')}</h2>
          <p>{t('cta.body')}</p>
          <Link to='/contact' className='btn btn--white'>
            {t('common.contactUs')} <ArrowLeft size={18} className='flip-ltr' aria-hidden='true' />
          </Link>
        </div>
      </div>

      <div className='tc__image'>
        <img src={lounge} alt='' loading='lazy' />
      </div>

      {item && (
        <div className='tc__testimonials'>
          <div className='reveal'>
            <p className='eyebrow'>TESTIMONIALS</p>
            <h2 className='tc__title'>{t('testimonials.title')}</h2>
            <figure className='tc__quote' key={i}>
              <Quote className='tc__quote-mark' size={28} aria-hidden='true' />
              <blockquote>“{L(item.quote)}”</blockquote>
              <figcaption>
                <span className='tc__avatar' aria-hidden='true'>{L(item.name).replace(/^[^ ]+ /, '').charAt(0)}</span>
                <span>
                  <strong>{L(item.name)}</strong>
                  <small>{L(item.project)}</small>
                </span>
              </figcaption>
            </figure>
            <div className='tc__dots'>
              {testimonials.map((_, n) => (
                <button
                  key={n}
                  type='button'
                  className={n === i ? 'is-active' : ''}
                  onClick={() => setI(n)}
                  aria-label={`${n + 1} / ${testimonials.length}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
