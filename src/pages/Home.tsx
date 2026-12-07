import { Link } from 'react-router-dom'
import Pipeline from '../components/Pipeline'
import ProjectCard from '../components/ProjectCard'
import { expertise, profile } from '../data/profile'
import { featuredProjects } from '../data/projects'
import { diceLoss } from '../data/writing'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-label"><i aria-hidden="true" /> AI Engineer</p>
            <h1>Hossein<br />Heydari<span>.</span></h1>
            <p className="hero-lede">
              I build <strong>LLM applications, retrieval systems, and AI agents</strong> that answer from documents, code, and other traceable sources.
            </p>
            <div className="actions">
              <Link to="/#work" className="button button-primary">Explore my work <span className="arrow arrow-down" aria-hidden="true" /></Link>
              <a href={profile.github} className="button">View GitHub <span className="arrow arrow-external" aria-hidden="true" /></a>
            </div>
          </div>
          <Pipeline />
        </div>
      </section>

      <section id="work" className="section" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-heading">
            <h2 id="work-heading">Selected work</h2>
            <Link className="text-link" to="/projects">All projects <span className="arrow arrow-external" aria-hidden="true" /></Link>
          </div>
          <div className="feature-grid">
            {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} featured />)}
          </div>
        </div>
      </section>

      <section className="section shaded" id="about">
        <div className="container about-grid">
          <div>
            <h2>About me</h2>
            <p className="about-lede">I’m a Computer Engineering student at Islamic Azad University, focused on building practical AI software.</p>
            <p>I work across document ingestion, retrieval, generation, and serving. I care about how a system behaves when evidence is weak, how users can check an answer, and which behaviors a test can actually verify.</p>
          </div>
          <div className="experience">
            <p className="eyebrow">June 2026 – Present · Volunteer</p>
            <h3>LLM workstream at VEXONOVA</h3>
            <p>I lead LLM development across open-source projects at VEXONOVA (AI Builders Iran). My contributions include RAG pipelines, structured model outputs, architecture, code review, and API and Docker packaging.</p>
            <a className="text-link" href={profile.organization}>Organization on GitHub <span className="arrow arrow-external" aria-hidden="true" /></a>
          </div>
        </div>
        <div className="container expertise">
          <h3>Technical expertise</h3>
          <dl>
            {expertise.map(({ title, items }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section writing">
        <div className="container">
          <div className="section-heading"><h2>Technical writing</h2></div>
          <Link className="writing-link" to={diceLoss.path}>
            <div>
              <p className="eyebrow">Computer vision · Loss functions</p>
              <h3>{diceLoss.title}</h3>
              <p>{diceLoss.summary}</p>
            </div>
            <span className="writing-arrow arrow arrow-external" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="contact" className="section contact" aria-labelledby="contact-heading">
        <div className="container contact-inner">
          <div>
            <h2 id="contact-heading">Get in touch</h2>
            <p>For AI engineering work, open-source collaboration, or a question about a project.</p>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Email me <span className="arrow arrow-external" aria-hidden="true" /></a>
          </div>
          <ul className="contact-links">
            <li><a href={profile.github}>GitHub <span className="arrow arrow-external" aria-hidden="true" /></a></li>
            <li><a href={profile.linkedin}>LinkedIn <span className="arrow arrow-external" aria-hidden="true" /></a></li>
            <li><a href={profile.telegram}>Telegram <span className="arrow arrow-external" aria-hidden="true" /></a></li>
          </ul>
        </div>
      </section>
    </>
  )
}
