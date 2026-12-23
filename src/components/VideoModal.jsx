import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function VideoModal({ open, onClose, src, poster, title }) {
  const { t } = useLanguage()
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    closeRef.current?.focus()
    document.body.classList.add('no-scroll')
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
      prev?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null
  return createPortal(
    <div className='lightbox' role='dialog' aria-modal='true' aria-label={title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button ref={closeRef} type='button' className='lightbox__close' onClick={onClose} aria-label={t('common.close')}>
        <X />
      </button>
      <video className='lightbox__video' src={src} poster={poster} controls autoPlay playsInline />
    </div>,
    document.body
  )
}
