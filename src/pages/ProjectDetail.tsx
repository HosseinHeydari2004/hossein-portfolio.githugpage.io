import { Link } from 'react-router-dom'
import Architecture from '../components/Architecture'
import type { Project } from '../data/projects'

export default function ProjectDetail({ project }: { project: Project }) {
  if (!project.details) return null
  const { system, problem, contribution, approach, decision, validation } = project.details

  return (
    <article className="page container case-study">
      <Link to="/projects" className="back-link"><span className="arrow arrow-back" aria-hidden="true" /> All projects</Link>
      <header className="page-heading">
        <p className="eyebrow">{project.field}</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </header>
      <div className="case-overview">
        <Architecture system={system} />
        <aside className="case-facts" aria-label="Project facts">
          <p className="project-status"><i aria-hidden="true" />{project.status}</p>
          <h2>Technology</h2>
          <ul>{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          {project.href && <a className="button button-primary" href={project.href}>View repository <span className="arrow arrow-external" aria-hidden="true" /></a>}
        </aside>
      </div>
      <div className="case-sections">
        <section><h2>The problem</h2><p>{problem}</p></section>
        <section><h2>My contribution</h2><p>{contribution}</p></section>
        <section><h2>Technical approach</h2><p>{approach}</p></section>
        <section><h2>Engineering decision</h2><p>{decision}</p></section>
        <section><h2>Validation and limitations</h2><p>{validation}</p></section>
      </div>
    </article>
  )
}
