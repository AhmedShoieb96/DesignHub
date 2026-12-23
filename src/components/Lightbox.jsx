import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

// Full-screen gallery viewer. Keyboard (arrows / Esc) and swipe support.
export default function Lightbox({ images, index, onClose, onIndex, alt = '' }) {
  const { t, isRtl } = useLanguage()
  const touch = useRef(null)
  const closeRef = useRef(null)
  const open = index !== null && index !== undefined
  const n = images.length

  const go = useCallback((d) => onIndex((i) => (i + d + n) % n), [n, onIndex])

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement
    closeRef.current?.focus()
    document.body.classList.add('no-scroll')
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // In RTL the "next" image is to the left.
      if (e.key === 'ArrowRight') go(isRtl ? -1 : 1)
      if (e.key === 'ArrowLeft') go(isRtl ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
      prevFocus?.focus?.()
    }
  }, [open, go, onClose, isRtl])

  if (!open) return null
  const img = images[index]

  return createPortal(
    <div
      className='lightbox'
      role='dialog'
      aria-modal='true'
      aria-label={alt}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) go((dx < 0) !== isRtl ? 1 : -1)
        touch.current = null
      }}
    >
      <button ref={closeRef} type='button' className='lightbox__close' onClick={onClose} aria-label={t('common.close')}>
        <X />
      </button>
      <span className='lightbox__count' dir='ltr'>{index + 1} / {n}</span>
      <img key={img.src} className='lightbox__img' src={img.src} alt={`${alt} — ${index + 1}`} />
      {n > 1 && (
        <>
          <button type='button' className='lightbox__nav lightbox__nav--prev' onClick={() => go(-1)} aria-label={t('common.prev')}>
            <ChevronRight className='flip-ltr' />
          </button>
          <button type='button' className='lightbox__nav lightbox__nav--next' onClick={() => go(1)} aria-label={t('common.next')}>
            <ChevronLeft className='flip-ltr' />
          </button>
        </>
      )}
    </div>,
    document.body
  )
}
