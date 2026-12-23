import { FaFacebookF, FaInstagram, FaBehance, FaWhatsapp, FaYoutube, FaTiktok, FaLinkedinIn } from 'react-icons/fa'
import { useContent } from '../content/ContentContext'

export const SOCIAL_ICONS = {
  facebook: FaFacebookF, instagram: FaInstagram, behance: FaBehance, whatsapp: FaWhatsapp,
  youtube: FaYoutube, tiktok: FaTiktok, linkedin: FaLinkedinIn,
}

export default function SocialIcons({ className = '' }) {
  const { social } = useContent()
  return (
    <ul className={`social ${className}`}>
      {social.map((s) => {
        const Icon = SOCIAL_ICONS[s.id]
        if (!Icon) return null
        return (
          <li key={s.id}>
            <a href={s.href} target='_blank' rel='noopener noreferrer' aria-label={`Design Hub — ${s.label}`}>
              <Icon aria-hidden='true' />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
