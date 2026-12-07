import { Link } from 'react-router-dom'
import ProjectVisual from '../components/ProjectVisual'
import type { Project } from '../data/projects'

function ProjectEvidence({ project }: { project: Project }) {
  const { details, study } = project
  const info = details ?? study
  return (
    <div className="case-sections">
      {info && <section><h2>The problem</h2><p>{info.problem}</p></section>}
      {details && <section><h2>My contribution</h2><p>{details.contribution}</p></section>}
      {info && <section><h2>Technical approach</h2><p>{info.approach}</p></section>}
      {details && <section><h2>Engineering decision</h2><p>{details.decision}</p></section>}
      {study && <section><h2>Pipeline</h2><ol className="case-pipeline">{study.pipeline.map((stage) => <li key={stage}>{stage}</li>)}</ol></section>}
      <section><h2>Validation and limitations</h2><p>{info?.validation ?? 'The portfolio records this as a practice or archive project. No verified evaluation results are available here.'}</p></section>
    </div>
  )
}

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="page container case-study">
      <Link to="/projects/" className="back-link"><span className="arrow arrow-back" aria-hidden="true" /> All projects</Link>
      <header className="page-heading">
        <p className="eyebrow">{project.field}</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </header>
      <div className="case-overview">
        <aside className="case-facts" aria-label="Project facts">
          <p className="project-status"><i aria-hidden="true" />{project.status}</p>
          <h2>Technology</h2>
          <ul className="tech-tags">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          <div className="case-actions">
            {project.href && <a className="button button-primary" href={project.href}>View repository <span className="arrow arrow-external" aria-hidden="true" /></a>}
            {project.demo && <a className="button button-quiet" href={project.demo}>Recorded demo <span className="arrow arrow-external" aria-hidden="true" /></a>}
            {project.note && <Link className="button button-quiet" to={project.note}>Technical note <span className="arrow" aria-hidden="true" /></Link>}
          </div>
        </aside>
        <ProjectVisual project={project} interactive />
      </div>
      {project.recording && <section className="case-recording" aria-labelledby="recording-heading">
        <h2 id="recording-heading">Recorded demo</h2>
        {project.slug === 'safety-monitoring' ? (
          <figure className="recording-monitor">
            <div className="monitor-screen">
              <video aria-label={`${project.title} recorded demonstration`} controls playsInline preload="none"
                poster={`${import.meta.env.BASE_URL}assets/safety-demo-poster.webp`}
                src={`${import.meta.env.BASE_URL}assets/${project.recording}`} />
            </div>
            <div className="monitor-stand" aria-hidden="true"><span /></div>
          </figure>
        ) : <video aria-label={`${project.title} recorded demonstration`} controls playsInline preload="none" src={`${import.meta.env.BASE_URL}assets/${project.recording}`} />}
        <p>Silent screen recording from the project repository. The technical approach below describes the pipeline shown.</p>
      </section>}
      <ProjectEvidence project={project} />
    </article>
  )
}
