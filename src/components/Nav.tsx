import { Link, NavLink } from 'react-router-dom'
import { profile } from '../data/profile'

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-brand">
          <span className="brand-mark" aria-hidden="true">H<span>.</span></span>
          {profile.name}
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/projects">Work</NavLink>
          <NavLink to="/notes/dice-loss">Writing</NavLink>
          <a href={profile.github}>GitHub <span className="arrow arrow-external" aria-hidden="true" /></a>
          <Link className="nav-contact" to="/#contact">Contact <span className="arrow arrow-external" aria-hidden="true" /></Link>
        </nav>
      </div>
    </header>
  )
}
