import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

const sections = ['work', 'about', 'expertise', 'experience', 'contact']

export default function Nav() {
  const { pathname, hash } = useLocation()
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const home = pathname === '/'

  useEffect(() => {
    if (!home) return
    const landmarks = sections.map((id) => document.getElementById(id))
    let pending = 0
    const update = () => {
      pending = 0
      const threshold = Math.min(window.innerHeight * 0.39, 280)
      const current = landmarks.findLast((section) => {
        if (!section) return false
        const rect = section.getBoundingClientRect()
        return rect.height > 0 && rect.top <= threshold
      })
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      setActive(atEnd ? 'contact' : current?.id ?? '')
    }
    const onScroll = () => { if (!pending) pending = requestAnimationFrame(update) }
    const resize = new ResizeObserver(onScroll)
    const main = document.querySelector('main')
    if (main) resize.observe(main)
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(pending)
    }
  }, [home, hash])

  return (
    <header className="nav" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="container nav-inner">
        <Link to="/" className="nav-brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">⌬</span>
          <span>HOSSEIN<span className="brand-suffix">.OS</span></span>
        </Link>
        <button ref={toggle} type="button" className="nav-toggle" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="primary-nav" className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {sections.map((section) => (
            <Link key={section} to={`/#${section}`} onClick={() => setOpen(false)} aria-current={home && active === section ? 'location' : undefined}>
              {section[0].toUpperCase() + section.slice(1)}
            </Link>
          ))}
          <Link to="/writing" onClick={() => setOpen(false)} aria-current={/^\/(writing|notes)(\/|$)/.test(pathname) ? 'page' : undefined}>Writing</Link>
        </nav>
        <a className="nav-github" href={profile.github}>GitHub <span className="arrow arrow-external" aria-hidden="true" /></a>
      </div>
    </header>
  )
}
