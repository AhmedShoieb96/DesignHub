import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/base.css'
import './styles/layout.css'
import './styles/home.css'
import './styles/pages.css'
import App from './App.jsx'

// The static SEO tags written at build time (scripts/seo-pages.mjs) are for
// crawlers; once the app runs, the <Seo /> component manages the head.
document.querySelectorAll('[data-seo]').forEach((el) => el.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)

// Tells the prerenderer (Puppeteer) that the first paint is committed.
if (typeof window !== 'undefined') {
  requestAnimationFrame(() => document.dispatchEvent(new Event('render-event')))
}
