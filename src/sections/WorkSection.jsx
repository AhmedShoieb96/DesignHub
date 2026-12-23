import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import SectionTitle from '../components/SectionTitle'
import { useContent } from '../content/ContentContext'

const FILTERS = [
  { id: 'all', cats: null },
  { id: 'interior', cats: ['interior', 'classic', 'kitchens'] },
  { id: 'commercial', cats: ['commercial'] },
  { id: 'exterior', cats: ['exterior'] },
  { id: 'execution', cats: ['execution'] },
]

export default function WorkSection() {
  const { t, L, isRtl } = useLanguage()
  const { projects } = useContent()
  const [filter, setFilter] = useState('all')
  const track = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const active = FILTERS.find((f) => f.id === filter)
  const list = active.cats ? projects.filter((p) => active.cats.includes(p.category)) : projects

  const updateEdges = () => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const x = Math.abs(el.scrollLeft) // RTL scrollLeft is negative
    setEdges({ start: x < 4, end: x > max - 4 })
  }

  useEffect(() => {
    track.current?.scrollTo({ left: 0 })
    updateEdges()
  }, [filter, isRtl])

  // Physical arrows: the left button always scrolls the strip left.
  const atLeft = isRtl ? edges.end : edges.start
  const atRight = isRtl ? edges.start : edges.end

  const scroll = (dir) => {
    const el = track.current
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section className='section work-section'>
      <div className='container work-section__head'>
        <div className='chips' role='tablist' aria-label={t('workSection.title')}>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type='button'
              role='tab'
              aria-selected={filter === f.id}
              className={`chip ${filter === f.id ? 'is-active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {t(`categories.${f.id}`)}
            </button>
          ))}
        </div>
        <SectionTitle eyebrow='OUR WORK' title={t('workSection.title')} />
        <Link to='/portfolio' className='link-arrow work-section__all'>
          {t('common.allProjects')} <ArrowLeft size={16} className='flip-ltr' aria-hidden='true' />
        </Link>
      </div>

      <div className='work-strip'>
        <button type='button' className='strip-arrow strip-arrow--left' onClick={() => scroll(-1)} disabled={atLeft} aria-label={t(isRtl ? 'common.next' : 'common.prev')}>
          <ArrowLeft size={20} />
        </button>
        <div className='work-strip__track' ref={track} onScroll={updateEdges}>
          {list.map((p) => (
            <Link key={p.slug} to={`/portfolio/${p.slug}`} className='work-tile'>
              <img src={p.cover.thumb} alt={L(p.title)} loading='lazy' decoding='async' />
              <span className='work-tile__info'>
                <span className='work-tile__cat'>{t(`categories.${p.category}`)}</span>
                <span className='work-tile__title'>{L(p.title)}</span>
              </span>
            </Link>
          ))}
        </div>
        <button type='button' className='strip-arrow strip-arrow--right' onClick={() => scroll(1)} disabled={atRight} aria-label={t(isRtl ? 'common.prev' : 'common.next')}>
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  )
}
