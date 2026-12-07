import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import Architecture from './Architecture'

export default function ProjectCard({ project, level = 'h3' }: { project: Project; level?: 'h2' | 'h3' }) {
  const Heading = level

  return (
    <article className={project.details ? `project project-${project.details.system}` : 'project project-archive'}>
      <div className="project-copy">
        <p className="eyebrow">{project.field}</p>
        <Heading>{project.title}</Heading>
        <p>{project.description}</p>
        {project.details && <p className="project-role"><strong>My role</strong> {project.details.role}</p>}
        <p className="project-status"><i aria-hidden="true" />{project.status}</p>
        <p className="project-stack">{project.stack.join(' / ')}</p>
        <div className="project-links">
          {project.details && <Link className="text-link" to={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`}>Case study <span className="arrow" aria-hidden="true" /></Link>}
          {project.href && <a className="text-link" href={project.href} aria-label={`Repository for ${project.title} on GitHub`}>Repository <span className="arrow arrow-external" aria-hidden="true" /></a>}
          {project.note && <Link className="text-link" to={project.note}>Technical note <span className="arrow" aria-hidden="true" /></Link>}
        </div>
      </div>
      {project.details && <Architecture system={project.details.system} />}
    </article>
  )
}
