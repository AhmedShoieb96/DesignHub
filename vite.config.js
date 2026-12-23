import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from '@prerenderer/rollup-plugin'
import { projectsMeta } from './src/data/projects.meta.js'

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

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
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
}))
