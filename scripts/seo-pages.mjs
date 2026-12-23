// Writes a static HTML page per route into dist/ (after `vite build`), each with
// its own <title>, description, canonical, Open Graph / Twitter tags, JSON-LD and
// crawlable text. Social previews (WhatsApp, Facebook) and search engines read
// these without running JavaScript. On startup the app removes the [data-seo]
// tags and React renders its own (see src/main.jsx).
//
// Skipped when the Puppeteer prerender already produced full pages.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defaultContent } from '../src/content/defaults.js'
import { translations } from '../src/i18n/translations.js'
import { SITE_URL, contact } from '../src/data/site.js'

const DIST = fileURLToPath(new URL('../dist/', import.meta.url))
const file = (route) => `${DIST}${route === '/' ? '' : route.slice(1) + '/'}index.html`

if (existsSync(`${DIST}about/index.html`)) {
  console.log('seo-pages: prerendered pages found, skipping')
  process.exit(0)
}

const T = translations.ar
const BRAND = 'Design Hub'
const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const abs = (u) => (u.startsWith('http') ? u : `${SITE_URL}${u}`)
const cut = (s, n = 160) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s)

const projects = defaultContent.projects.filter((p) => !p.hidden && p.images.length)
const services = defaultContent.services.filter((s) => !s.hidden)
const catName = (c) => T.categories?.[c] || c

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [[T.nav.home, '/'], ...items].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
})
const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`
const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`
const projectLinks = (ps) => list(ps.map((p) => link(`/portfolio/${p.slug}`, p.title.ar)))
const serviceLinks = list(services.map((s) => link(`/services/${s.slug}`, s.title.ar)))

const pages = [
  {
    route: '/',
    title: T.seo.home,
    description: T.seo.homeDesc,
    image: '/og-image.jpg',
    h1: `${BRAND} — ${T.hero.title1} ${T.hero.title2}`,
    body: `<h2>${esc(T.nav.services)}</h2>${serviceLinks}<h2>${esc(T.nav.portfolio)}</h2>${projectLinks(projects.slice(0, 12))}`,
  },
  {
    route: '/about',
    title: T.seo.about,
    description: T.seo.aboutDesc,
    image: defaultContent.images.team,
    h1: T.seo.about,
    breadcrumb: [[T.nav.about, '/about']],
    body: `<p>${defaultContent.founders.map((f) => esc(f.name.ar || f.name.en || f.name)).join(' · ')}</p>`,
  },
  {
    route: '/services',
    title: T.seo.services,
    description: T.seo.servicesDesc,
    image: defaultContent.images.servicesHero,
    h1: T.seo.services,
    breadcrumb: [[T.nav.services, '/services']],
    body: serviceLinks,
  },
  ...services.map((s) => ({
    route: `/services/${s.slug}`,
    title: s.title.ar,
    description: cut(s.intro.ar),
    image: s.image,
    h1: s.title.ar,
    breadcrumb: [[T.nav.services, '/services'], [s.title.ar, `/services/${s.slug}`]],
    body: `<p>${esc(s.intro.ar)}</p>${list(s.includes.ar.map(esc))}`,
    schema: {
      '@type': 'Service',
      name: s.title.ar,
      alternateName: s.title.en,
      serviceType: s.title.en,
      description: s.intro.ar,
      image: abs(s.image),
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: 'Egypt' },
    },
  })),
  {
    route: '/portfolio',
    title: T.seo.portfolio,
    description: T.seo.portfolioDesc,
    image: defaultContent.images.portfolioHero,
    h1: T.seo.portfolio,
    breadcrumb: [[T.nav.portfolio, '/portfolio']],
    body: projectLinks(projects),
  },
  ...projects.map((p) => ({
    route: `/portfolio/${p.slug}`,
    title: p.title.ar,
    description: cut(p.summary.ar),
    image: p.images[0].src,
    h1: p.title.ar,
    breadcrumb: [[T.nav.portfolio, '/portfolio'], [p.title.ar, `/portfolio/${p.slug}`]],
    body:
      `<p>${esc(catName(p.category))}${p.style?.ar ? ' · ' + esc(p.style.ar) : ''}</p><p>${esc(p.body?.ar || p.summary.ar)}</p>` +
      p.images.map((im, i) => `<img src="${esc(im.thumb || im.src)}" alt="${esc(`${p.title.ar} ${i + 1}`)}" loading="lazy">`).join(''),
    schema: {
      '@type': 'CreativeWork',
      name: p.title.ar,
      alternateName: p.title.en,
      description: p.summary.ar,
      genre: catName(p.category),
      image: p.images.map((i) => abs(i.src)),
      creator: { '@id': `${SITE_URL}/#organization` },
    },
  })),
  {
    route: '/videos',
    title: T.seo.videos,
    description: T.seo.videosDesc,
    image: defaultContent.settings.video.poster,
    h1: T.seo.videos,
    breadcrumb: [[T.nav.videos, '/videos']],
    body: '',
    schema: {
      '@type': 'VideoObject',
      name: `${BRAND} — ${T.seo.videos}`,
      description: T.seo.videosDesc,
      thumbnailUrl: abs(defaultContent.settings.video.poster),
      contentUrl: abs(defaultContent.settings.video.src),
      uploadDate: '2025-01-01',
    },
  },
  {
    route: '/contact',
    title: T.seo.contact,
    description: T.seo.contactDesc,
    image: defaultContent.images.contactHero,
    h1: T.seo.contact,
    breadcrumb: [[T.nav.contact, '/contact']],
    body: `<p>${link(`tel:${contact.phone.replace(/\s/g, '')}`, contact.phone)} · ${link(`mailto:${contact.email}`, contact.email)}</p><p>${esc(contact.address.ar)}</p><p>${esc(contact.hours.ar)}</p>`,
  },
]

const template = readFileSync(`${DIST}index.html`, 'utf8')

for (const p of pages) {
  const url = `${SITE_URL}${p.route === '/' ? '/' : p.route}`
  const fullTitle = p.title.includes(BRAND) ? p.title : `${p.title} | ${BRAND}`
  const img = abs(p.image)
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: fullTitle,
      description: p.description,
      inLanguage: 'ar',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      primaryImageOfPage: img,
    },
    p.breadcrumb && crumbs(p.breadcrumb),
    p.schema && { ...p.schema, url },
  ].filter(Boolean)

  const head = [
    `<title data-seo>${esc(fullTitle)}</title>`,
    `<meta data-seo name="description" content="${esc(p.description)}">`,
    `<link data-seo rel="canonical" href="${esc(url)}">`,
    `<meta data-seo property="og:type" content="${p.route.startsWith('/portfolio/') ? 'article' : 'website'}">`,
    `<meta data-seo property="og:locale" content="ar_EG">`,
    `<meta data-seo property="og:site_name" content="${BRAND}">`,
    `<meta data-seo property="og:url" content="${esc(url)}">`,
    `<meta data-seo property="og:title" content="${esc(fullTitle)}">`,
    `<meta data-seo property="og:description" content="${esc(p.description)}">`,
    `<meta data-seo property="og:image" content="${esc(img)}">`,
    `<meta data-seo name="twitter:card" content="summary_large_image">`,
    `<meta data-seo name="twitter:title" content="${esc(fullTitle)}">`,
    `<meta data-seo name="twitter:description" content="${esc(p.description)}">`,
    `<meta data-seo name="twitter:image" content="${esc(img)}">`,
    `<script data-seo type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')

  const nav = ['/', '/about', '/services', '/portfolio', '/videos', '/contact']
    .map((r, i) => link(r, T.nav[['home', 'about', 'services', 'portfolio', 'videos', 'contact'][i]]))
    .join(' · ')
  const fallback = `<noscript><nav>${nav}</nav><main><h1>${esc(p.h1)}</h1><p>${esc(p.description)}</p>${p.body}</main><footer><p>${BRAND} · ${link(`tel:${contact.phone.replace(/\s/g, '')}`, contact.phone)}</p></footer></noscript>`

  let html = template.replace('</head>', `    ${head}\n  </head>`)
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, fallback)
  if (!html.includes(fallback)) throw new Error(`seo-pages: no <noscript> fallback in the template (${p.route})`)

  const out = file(p.route)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}
console.log(`seo-pages: ${pages.length} pages written`)
