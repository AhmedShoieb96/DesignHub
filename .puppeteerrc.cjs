// Puppeteer is only used to prerender pages on local builds. Vercel builds skip
// prerendering (scripts/seo-pages.mjs writes the SEO pages instead), so there is
// no need to download Chrome there.
module.exports = {
  skipDownload: Boolean(process.env.VERCEL),
}
