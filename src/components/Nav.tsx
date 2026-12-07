import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

export default function Nav() {
  const { pathname, hash } = useLocation()

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-brand">
          <span className="brand-mark" aria-hidden="true">HH<span>.</span></span>
          <span>{profile.name}</span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <Link to="/" aria-current={pathname === '/' && !hash ? 'page' : undefined}>Home</Link>
          <NavLink to="/projects">Projects</NavLink>
          <Link to="/#about" aria-current={hash === '#about' ? 'location' : undefined}>About</Link>
          <Link to="/writing" aria-current={/^\/(writing|notes)(\/|$)/.test(pathname) ? 'page' : undefined}>Writing</Link>
          <Link to="/#contact" aria-current={hash === '#contact' ? 'location' : undefined}>Contact</Link>
        </nav>
        <a className="nav-github" href={profile.github}>GitHub <span className="arrow arrow-external" aria-hidden="true" /></a>
      </div>
    </header>
  )
}
