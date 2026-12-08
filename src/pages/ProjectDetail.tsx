import { Link } from 'react-router-dom'
import ProjectVisual from '../components/ProjectVisual'
import type { Project } from '../data/projects'

function ResearchCase({ study }: { study: NonNullable<Project['caseStudy']> }) {
  return (
    <>
      <section className="research-workflow" aria-labelledby="workflow-heading">
        <div className="section-heading"><h2 id="workflow-heading">{study.workflowTitle}</h2></div>
        <ol className="workflow-stages">
          {study.stages.map((stage, index) => (
            <li key={stage.title} data-stage-status={stage.status}>
              <details name="research-workflow" open={index === 0}>
                <summary>
                  <span>{stage.title}</span>
                  {stage.status && <span className="stage-status">{stage.status}</span>}
                </summary>
                <div className="stage-description">
                  <p>{stage.description}</p>
                  {stage.href && <a className="text-link" href={stage.href}>View {stage.status === 'Planned' ? 'roadmap' : 'source'} <span className="arrow arrow-external" aria-hidden="true" /></a>}
                </div>
              </details>
            </li>
          ))}
        </ol>
      </section>
      {study.results && <section className="research-results" aria-labelledby="results-heading">
        <h2 id="results-heading">Reported classification results</h2>
        <dl>{study.results.metrics.map(({ label, value }) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}</dl>
        <p>Source <a className="text-link" href={study.results.report}>Classification modeling report <span className="arrow arrow-external" aria-hidden="true" /></a></p>
      </section>}
    </>
  )
}

function ProjectEvidence({ project }: { project: Project }) {
  const { details, study } = project
  const info = details ?? study
  return (
    <div className="case-sections">
      {info && <section><h2>The problem</h2><p>{info.problem}</p></section>}
      {details && <section><h2>My contribution</h2><p>{details.contribution}</p></section>}
      {info && <section><h2>Technical approach</h2><p>{info.approach}</p></section>}
      {details && <section><h2>Engineering decision</h2><p>{details.decision}</p></section>}
      {study && !project.caseStudy && <section><h2>Pipeline</h2><ol className="case-pipeline">{study.pipeline.map((stage) => <li key={stage}>{stage}</li>)}</ol></section>}
      <section><h2>Validation and limitations</h2><p>{info?.validation ?? 'The portfolio records this as a practice or archive project. No verified evaluation results are available here.'}</p></section>
    </div>
  )
}

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className={`page container case-study${project.caseStudy ? ' research-case' : ''}`}>
      <Link to="/projects/" className="back-link"><span className="arrow arrow-back" aria-hidden="true" /> All projects</Link>
      <header className="page-heading">
        <p className="eyebrow">{project.field}</p>
        <h1>{project.title}</h1>
        <p data-motion="copy">{project.description}</p>
      </header>
      <div className="case-overview">
        <aside className="case-facts" aria-label="Project facts">
          <p className="project-status" data-status={project.status}><i aria-hidden="true" />{project.status}</p>
          <h2>Technology</h2>
          <ul className="tech-tags">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          <div className="case-actions">
            {project.href && <a className="button button-primary" href={project.href}>View repository <span className="arrow arrow-external" aria-hidden="true" /></a>}
            {project.demo && <a className="button button-quiet" href={project.demo}>{project.slug === 'brain-mri-tumor-analysis' ? 'Demo on GitHub' : 'Recorded demo'} <span className="arrow arrow-external" aria-hidden="true" /></a>}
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
        ) : <video aria-label={`${project.title} recorded demonstration`} controls playsInline preload="none"
          poster={project.slug === 'brain-mri-tumor-analysis' ? `${import.meta.env.BASE_URL}assets/brain-mri-demo-poster.webp` : undefined}
          src={`${import.meta.env.BASE_URL}assets/${project.recording}`} />}
        <p>Silent screen recording from the project repository. The technical approach below describes the pipeline shown.</p>
      </section>}
      {project.caseStudy && <ResearchCase study={project.caseStudy} />}
      <ProjectEvidence project={project} />
      {project.caseStudy && <section className="research-sources" aria-labelledby="sources-heading">
        <h2 id="sources-heading">Project sources</h2>
        <ul>{project.caseStudy.sources.map(({ label, href }) => (
          <li key={href}><a className="text-link" href={href}>{label} <span className="arrow arrow-external" aria-hidden="true" /></a></li>
        ))}</ul>
      </section>}
    </article>
  )
}
