import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

export default function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const Heading = featured ? 'h3' : 'h2'

  return (
    <article className={featured ? 'project-card project-feature' : 'project-card'}>
      <div className="project-copy">
        <span className="eyebrow">{project.field}</span>
        <Heading>{project.title}</Heading>
        <p>{project.description}</p>
      </div>
      <div className="project-meta">
        <p className="project-status"><i aria-hidden="true" />{project.status}</p>
        <p className="project-stack">{project.stack.join(' · ')}</p>
        <div className="project-links">
          {project.details && (
            <Link to={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`}>
              Case study <span className="arrow" aria-hidden="true" />
            </Link>
          )}
          {project.href && (
            <a href={project.href} aria-label={`${project.title} on GitHub`}>
              GitHub <span className="arrow arrow-external" aria-hidden="true" />
            </a>
          )}
          {project.note && <Link to={project.note}>Read the technical note <span className="arrow" aria-hidden="true" /></Link>}
        </div>
      </div>
    </article>
  )
}
