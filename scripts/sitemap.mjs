// Regenerates public/sitemap.xml from the site routes. Runs before every build.
import { writeFileSync } from 'node:fs'
import { projectsMeta } from '../src/data/projects.meta.js'

const SITE = 'https://designhub.uno'
const services = ['turnkey', 'kitchens-bathrooms', 'interior-design', 'finishing', 'exterior-design', 'supervision']
const today = new Date().toISOString().slice(0, 10)

const urls = [
  ['/', '1.0', 'weekly'],
  ['/portfolio', '0.9', 'weekly'],
  ['/services', '0.9', 'monthly'],
  ...services.map((s) => [`/services/${s}`, '0.8', 'monthly']),
  ...projectsMeta.map((p) => [`/portfolio/${p.slug}`, '0.7', 'monthly']),
  ['/about', '0.7', 'monthly'],
  ['/videos', '0.6', 'monthly'],
  ['/contact', '0.8', 'yearly'],
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(([loc, priority, freq]) => `  <url><loc>${SITE}${loc}</loc><lastmod>${today}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority></url>`)
  .join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`sitemap.xml: ${urls.length} urls`)
