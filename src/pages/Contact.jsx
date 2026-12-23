import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SocialIcons from '../components/SocialIcons'
import { useLanguage } from '../i18n/LanguageContext'
import { SITE_URL } from '../data/site'
import { useContent } from '../content/ContentContext'

const EMPTY = { name: '', phone: '', service: '', message: '' }

export default function Contact() {
  const { t, L } = useLanguage()
  const { contact, services, images } = useContent()
  const heroImg = images.contactHero
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState(null) // null | 'error' | 'sent'

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) {
      setStatus('error')
      return
    }
    const svc = services.find((s) => s.slug === form.service)
    const text = [
      t('contactPage.waIntro'),
      `${t('contactPage.name')}: ${form.name}`,
      `${t('contactPage.phoneField')}: ${form.phone}`,
      svc && `${t('contactPage.service')}: ${L(svc.title)}`,
      form.message && `${t('contactPage.message')}: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n')
    try { await navigator.clipboard.writeText(text) } catch { /* clipboard unavailable */ }
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setStatus('sent')
    setForm(EMPTY)
  }

  const cards = [
    { icon: Phone, label: t('contactPage.phone'), value: contact.phone, href: contact.phoneHref, ltr: true },
    { icon: FaWhatsapp, label: t('common.whatsapp'), value: contact.phone, href: `https://wa.me/${contact.whatsapp}`, ltr: true, ext: true },
    { icon: Mail, label: t('contactPage.email'), value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, label: t('contactPage.address'), value: L(contact.address), href: contact.mapsHref, ext: true },
    { icon: Clock, label: t('contactPage.hours'), value: L(contact.hours) },
  ]

  return (
    <>
      <Seo
        title={t('seo.contact')}
        description={t('seo.contactDesc')}
        path='/contact'
        jsonLd={{ '@context': 'https://schema.org', '@type': 'ContactPage', url: `${SITE_URL}/contact`, mainEntity: { '@id': `${SITE_URL}/#localbusiness` } }}
      />
      <PageHero image={heroImg} eyebrow='CONTACT US' title={t('contactPage.title')} lead={t('contactPage.lead')} crumbs={[{ label: t('nav.contact') }]} />

      <section className='section'>
        <div className='container contact'>
          <div className='contact__info reveal'>
            <p className='eyebrow'>GET IN TOUCH</p>
            <h2 className='contact__h'>{t('contactPage.infoTitle')}</h2>
            <ul className='contact__cards'>
              {cards.map(({ icon: Icon, label, value, href, ltr, ext }) => {
                const inner = (
                  <>
                    <span className='contact__icon'><Icon size={20} aria-hidden='true' /></span>
                    <span>
                      <small>{label}</small>
                      <strong dir={ltr ? 'ltr' : undefined}>{value}</strong>
                    </span>
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className='contact__card' {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
                    ) : (
                      <div className='contact__card'>{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
            <SocialIcons className='social--dark' />
          </div>

          <div className='contact__form-wrap reveal'>
            <h2 className='contact__h'>{t('contactPage.formTitle')}</h2>
            <form className='form' onSubmit={submit} noValidate>
              <div className='form__row'>
                <label className='field'>
                  <span>{t('contactPage.name')} *</span>
                  <input name='name' value={form.name} onChange={change} autoComplete='name' required aria-invalid={status === 'error' && !form.name.trim()} />
                </label>
                <label className='field'>
                  <span>{t('contactPage.phoneField')} *</span>
                  <input name='phone' type='tel' dir='ltr' value={form.phone} onChange={change} autoComplete='tel' required aria-invalid={status === 'error' && !form.phone.trim()} />
                </label>
              </div>
              <label className='field'>
                <span>{t('contactPage.service')}</span>
                <select name='service' value={form.service} onChange={change}>
                  <option value=''>{t('contactPage.chooseService')}</option>
                  {services.map((s) => <option key={s.slug} value={s.slug}>{L(s.title)}</option>)}
                </select>
              </label>
              <label className='field'>
                <span>{t('contactPage.message')}</span>
                <textarea name='message' rows={5} value={form.message} onChange={change} placeholder={t('contactPage.messagePh')} />
              </label>
              {status === 'error' && <p className='form__msg form__msg--error' role='alert'>{t('contactPage.required')}</p>}
              {status === 'sent' && (
                <p className='form__msg form__msg--ok' role='status'>
                  <CheckCircle2 size={18} aria-hidden='true' /> {t('contactPage.sent', { phone: contact.phone })}
                </p>
              )}
              <button type='submit' className='btn btn--primary btn--lg btn--block'>
                <Send size={18} className='flip-rtl' aria-hidden='true' /> {t('contactPage.send')}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
