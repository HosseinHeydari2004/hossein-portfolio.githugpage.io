import { Link } from 'react-router-dom'
import Pipeline from '../components/Pipeline'
import type { Project } from '../data/projects'

export default function ProjectDetail({ project }: { project: Project }) {
  if (!project.details) return null

  return (
    <article className="page container">
      <Link to="/projects" className="back-link"><span className="arrow arrow-back" aria-hidden="true" /> All projects</Link>
      <header className="page-heading">
        <p className="eyebrow">{project.field}</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <p className="project-status"><i aria-hidden="true" />{project.status}</p>
      </header>
      <div className="detail-grid">
        <div className="prose">
          <h2>My contribution</h2>
          <p>{project.details.contribution}</p>
          <h2>System design</h2>
          <p>{project.details.approach}</p>
          <h2>Validation and limitations</h2>
          <p>{project.details.validation}</p>
        </div>
        <aside className="detail-aside">
          {project.slug === 'teamdocs-ai' && <Pipeline />}
          <div className="stack-panel">
            <h2>Technology</h2>
            <p className="project-stack">{project.stack.join(' · ')}</p>
            {project.href && <a className="text-link" href={project.href}>View repository <span className="arrow arrow-external" aria-hidden="true" /></a>}
          </div>
        </aside>
      </div>
    </article>
  )
}
