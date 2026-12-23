import { useLanguage } from '../i18n/LanguageContext'
import { SITE_URL } from '../data/site'

// React 19 hoists <title>, <meta> and <link> into <head>.
export default function Seo({ title, description, path = '/', image, jsonLd, noindex = false }) {
  const { lang } = useLanguage()
  const fullTitle = title ? (title.includes('Design Hub') ? title : `${title} | Design Hub`) : 'Design Hub'
  const canonical = `${SITE_URL}${path}`
  const img = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : `${SITE_URL}/og-image.jpg`

  return (
    <>
      <title>{fullTitle}</title>
      <meta name='description' content={description} />
      <link rel='canonical' href={canonical} />
      {noindex && <meta name='robots' content='noindex, nofollow' />}
      <meta property='og:type' content='website' />
      <meta property='og:locale' content={lang === 'ar' ? 'ar_EG' : 'en_US'} />
      <meta property='og:url' content={canonical} />
      <meta property='og:title' content={fullTitle} />
      <meta property='og:description' content={description} />
      <meta property='og:image' content={img} />
      <meta property='og:site_name' content='Design Hub' />
      <meta name='twitter:card' content='summary_large_image' />
      <meta name='twitter:title' content={fullTitle} />
      <meta name='twitter:description' content={description} />
      <meta name='twitter:image' content={img} />
      {jsonLd && <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </>
  )
}
