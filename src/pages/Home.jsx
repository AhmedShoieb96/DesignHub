import Seo from '../components/Seo'
import Hero from '../sections/Hero'
import AboutIntro from '../sections/AboutIntro'
import ServicesSection from '../sections/ServicesSection'
import WorkSection from '../sections/WorkSection'
import VideoBanner from '../sections/VideoBanner'
import ProcessSection from '../sections/ProcessSection'
import TestimonialsContact from '../sections/TestimonialsContact'
import { useLanguage } from '../i18n/LanguageContext'
import { SITE_URL } from '../data/site'
import { useContent } from '../content/ContentContext'

export default function Home() {
  const { t } = useLanguage()
  const { sections: s } = useContent()
  return (
    <>
      <Seo
        title={t('seo.home')}
        description={t('seo.homeDesc')}
        path='/'
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: t('seo.home'),
          url: `${SITE_URL}/`,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` },
        }}
      />
      {s.hero && <Hero />}
      {s.about && <AboutIntro />}
      {s.services && <ServicesSection />}
      {s.work && <WorkSection />}
      {s.video && <VideoBanner />}
      {s.process && <ProcessSection />}
      {s.testimonials && <TestimonialsContact />}
    </>
  )
}
