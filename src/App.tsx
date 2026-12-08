import { lazy, Suspense, useEffect, useRef } from 'react'
import type { ComponentType } from 'react'
import { Link, Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import PointerEffects from './components/PointerEffects'
import ScrollMotion from './components/ScrollMotion'
import Home from './pages/Home'
import { profile } from './data/profile'
import { projects } from './data/projects'
import type { Project } from './data/projects'
import { pageMetadata, pagesSite } from './data/site'
import { diceLoss } from './data/writing'

type RouteViews = {
  Projects: ComponentType
  ProjectDetail: ComponentType<{ project: Project }>
  Writing: ComponentType
  Article: ComponentType
}

const lazyViews: RouteViews = {
  Projects: lazy(() => import('./pages/Projects')),
  ProjectDetail: lazy(() => import('./pages/ProjectDetail')),
  Writing: lazy(() => import('./pages/Writing')),
  Article: lazy(() => import('./pages/Article')),
}

export default function App({ views = lazyViews }: { views?: RouteViews }) {
  const { Projects, ProjectDetail, Writing, Article } = views
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const previous = useRef<string | null>(null)

  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/'
    const metadata = pageMetadata.find((page) => page.path === path)
    document.title = metadata?.title ?? 'Page not found | Hossein Heydari'
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata?.description ?? '')
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata?.description ?? '')
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical && metadata) {
      const url = `${pagesSite}${path === '/' ? '/' : `${path}/`}`
      canonical.setAttribute('href', url)
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', url)
    }

    const location = pathname + hash
    if (previous.current === location) return
    const initial = previous.current === null
    previous.current = location

    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    } else if (!initial) {
      mainRef.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <>
      <a href="#main-content" className="skip-link" onClick={(event) => {
        event.preventDefault()
        mainRef.current?.focus()
      }}>Skip to content</a>
      <Nav />
      <PointerEffects />
      <ScrollMotion />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Suspense fallback={<p className="container loading" role="status">Loading page…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            {projects.map((project) => (
              <Route key={project.slug} path={`/projects/${project.slug}`} element={<ProjectDetail project={project} />} />
            ))}
            <Route path="/writing" element={<Writing />} />
            <Route path={diceLoss.path} element={<Article />} />
            <Route path="*" element={
              <section className="page container">
                <h1>Page not found</h1>
                <p>The requested page could not be found.</p>
                <Link to="/" className="text-link"><span className="arrow arrow-back" aria-hidden="true" /> Back to home</Link>
              </section>
            } />
          </Routes>
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span><strong>{profile.name}</strong> · AI Engineer</span>
          <a href={profile.github}>GitHub <span className="arrow arrow-external" aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  )
}
