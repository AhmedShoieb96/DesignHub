import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from '@prerenderer/rollup-plugin'
import { projectsMeta } from './src/data/projects.meta.js'
import { SITE_URL } from './src/data/site.js'

const SERVICE_SLUGS = ['turnkey', 'kitchens-bathrooms', 'interior-design', 'finishing', 'exterior-design', 'supervision']

export const ROUTES = [
  '/',
  '/about',
  '/services',
  ...SERVICE_SLUGS.map((s) => `/services/${s}`),
  '/portfolio',
  ...projectsMeta.map((p) => `/portfolio/${p.slug}`),
  '/videos',
  '/contact',
]

// https://vite.dev/config/
// Prerendering runs headless Chrome. It is on for local builds and off on Vercel
// (its build image lacks Chrome's system libraries); set PRERENDER=true/false to force.
const PRERENDER = process.env.PRERENDER ? process.env.PRERENDER === 'true' : !process.env.VERCEL

export default defineConfig(({ command, mode }) => {
  // The Vercel ↔ Supabase integration names its variables SUPABASE_URL /
  // SUPABASE_ANON_KEY. Only these two public values are exposed to the browser.
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  const supabaseUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL || ''
  const supabaseAnon = env.VITE_SUPABASE_ANON_KEY || env.SUPABASE_ANON_KEY || ''

  return {
  define: {
    'import.meta.env.VITE_SUPABASE_URL': JSON.stringify(supabaseUrl),
    'import.meta.env.VITE_SUPABASE_ANON_KEY': JSON.stringify(supabaseAnon),
  },
  plugins: [
    react(),
    // index.html uses %SITE_URL% so the address lives in one place (src/data/site.js)
    { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL) },
    command === 'build' && PRERENDER &&
      prerender({
        routes: ROUTES,
        renderer: '@prerenderer/renderer-puppeteer',
        rendererOptions: {
          renderAfterDocumentEvent: 'render-event',
          maxConcurrentRoutes: 4,
          headless: true,
        },
        postProcess(rendered) {
          // Strip any internal scripts injected by the renderer
          rendered.html = rendered.html.replace(
            /<script (.*?)data-prerender-trigger(.*?)<\/script>/g,
            ''
          )
          return rendered
        },
      }),
  ].filter(Boolean),
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
}
})
