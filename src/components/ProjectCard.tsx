import { Link } from 'react-router-dom'
import type { PointerEvent } from 'react'
import type { Project } from '../data/projects'
import ProjectVisual from './ProjectVisual'

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch' || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
  const { currentTarget: card, clientX, clientY } = event
  const bounds = card.getBoundingClientRect()
  const x = (clientX - bounds.left) / bounds.width
  const y = (clientY - bounds.top) / bounds.height
  card.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`)
  card.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`)
  card.style.setProperty('--glow-x', `${x * 100}%`)
  card.style.setProperty('--glow-y', `${y * 100}%`)
}

export default function ProjectCard({ project, level = 'h3' }: { project: Project; level?: 'h2' | 'h3' }) {
  const Heading = level

  return (
    <article data-motion="card" className={`project project-${project.details?.system ?? project.slug}`} onPointerMove={tilt} onPointerLeave={(event) => {
      event.currentTarget.style.removeProperty('--tilt-x')
      event.currentTarget.style.removeProperty('--tilt-y')
      event.currentTarget.style.removeProperty('--glow-x')
      event.currentTarget.style.removeProperty('--glow-y')
    }}>
      <ProjectVisual project={project} />
      <div className="project-copy">
        <p className="eyebrow">{project.field}</p>
        <Heading><Link to={`/projects/${project.slug}/`}>{project.title}</Link></Heading>
        <p>{project.description}</p>
        <p className="project-status" data-status={project.status}><i aria-hidden="true" />{project.status}</p>
        <ul className="tech-tags">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="project-links">
          <Link className="text-link" to={`/projects/${project.slug}/`} aria-label={`Read the ${project.title} case study`}>Case study <span className="arrow" aria-hidden="true" /></Link>
          {project.href && <a className="text-link repo-link" href={project.href} aria-label={`Repository for ${project.title} on GitHub`}>GitHub <span className="arrow arrow-external" aria-hidden="true" /></a>}
        </div>
      </div>
    </article>
  )
}
