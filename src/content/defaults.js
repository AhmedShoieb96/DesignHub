// The site's built-in content. Everything here can be overridden from the
// dashboard (/admin); saved changes live in Supabase and replace these values.
// Plain data only (no imports of images or components) so it can be stored as JSON.
import { projectsMeta, CATEGORIES } from '../data/projects.meta.js'
import { services } from '../data/services.js'
import { contact, social, founders, testimonials } from '../data/site.js'
import media from './media.generated.js'

export { CATEGORIES }

const img = (slug, n) => ({
  src: `/media/projects/${slug}/${n}.webp`,
  thumb: `/media/projects/${slug}/${n}-sm.webp`,
})

const site = (name) => `/media/site/${name}.webp`

export const defaultContent = {
  settings: {
    contact: {
      phone: contact.phone,
      whatsapp: contact.whatsapp,
      email: contact.email,
      address: contact.address,
      hours: contact.hours,
      mapsHref: contact.mapsHref,
    },
    social,
    video: { src: '/media/reel.mp4', poster: site('reel-poster') },
  },

  images: {
    heroSlides: [site('hero-1'), site('hero-2'), site('hero-3'), site('hero-4')],
    about: site('about'),
    team: site('team'),
    videoBanner: site('video-banner'),
    lounge: site('lounge'),
    blueprint: site('blueprint-sm'),
    aboutHero: site('page-hero'),
    servicesHero: site('svc-interior'),
    portfolioHero: site('hero-4'),
    videosHero: site('video-banner'),
    contactHero: site('contact-hero'),
  },

  // Show / hide each home-page section.
  sections: {
    hero: true,
    about: true,
    services: true,
    work: true,
    video: true,
    process: true,
    testimonials: true,
  },

  projects: projectsMeta.map((p) => ({
    hidden: false,
    featured: false,
    ...p,
    images: (media[p.slug] || []).map((n) => img(p.slug, n)),
  })),

  services: services.map((s) => ({ hidden: false, ...s })),
  testimonials,
  founders,

  // Overrides for UI texts: { ar: { 'hero.title1': '…' }, en: { … } }
  texts: { ar: {}, en: {} },
}

export const CONTENT_KEYS = Object.keys(defaultContent)
