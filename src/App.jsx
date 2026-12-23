import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ContentProvider } from './content/ContentContext'
import { LanguageProvider } from './i18n/LanguageContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Portfolio from './pages/Portfolio'
import ProjectDetail from './pages/ProjectDetail'
import Videos from './pages/Videos'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// The dashboard is loaded only when /admin is opened (keeps the public site light).
const AdminApp = lazy(() => import('./admin/AdminApp'))

// Old URLs from the previous site, kept so existing links and search results still work.
const LEGACY = {
  '/interior': '/services/interior-design',
  '/exterior': '/services/exterior-design',
  '/construction': '/services/finishing',
  '/supervision': '/services/supervision',
  '/3d': '/portfolio',
  '/2d': '/portfolio',
  '/blogs': '/videos',
}

function Site() {
  return (
    <ContentProvider>
      <LanguageProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path='about' element={<About />} />
            <Route path='services' element={<Services />} />
            <Route path='services/:slug' element={<ServiceDetail />} />
            <Route path='portfolio' element={<Portfolio />} />
            <Route path='portfolio/:slug' element={<ProjectDetail />} />
            <Route path='videos' element={<Videos />} />
            <Route path='contact' element={<Contact />} />
            {Object.entries(LEGACY).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path='*' element={<NotFound />} />
          </Route>
        </Routes>
      </LanguageProvider>
    </ContentProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path='/admin/*'
          element={
            <Suspense fallback={<div className='adm-boot'>Design Hub</div>}>
              <AdminApp />
            </Suspense>
          }
        />
        <Route path='/*' element={<Site />} />
      </Routes>
    </BrowserRouter>
  )
}
