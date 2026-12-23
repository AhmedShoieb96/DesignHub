import { MessagesSquare, PencilRuler, HardHat, CircleCheck } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import SectionTitle from '../components/SectionTitle'

export default function ProcessSection({ className = '' }) {
  const { t } = useLanguage()
  const steps = [
    { icon: MessagesSquare, k: 's1' },
    { icon: PencilRuler, k: 's2' },
    { icon: HardHat, k: 's3' },
    { icon: CircleCheck, k: 's4' },
  ]
  return (
    <section className={`section process ${className}`}>
      <div className='container'>
        <SectionTitle eyebrow='OUR PROCESS' title={t('process.title')} />
        <ol className='process__list'>
          {steps.map(({ icon: Icon, k }, i) => (
            <li key={k} className='process__step reveal' style={{ '--d': `${i * 90}ms` }}>
              <span className='process__icon'><Icon size={22} strokeWidth={1.7} aria-hidden='true' /></span>
              <span className='process__num' dir='ltr'>0{i + 1}</span>
              <h3 className='process__title'>{t(`process.${k}`)}</h3>
              <p className='process__body'>{t(`process.${k}b`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
