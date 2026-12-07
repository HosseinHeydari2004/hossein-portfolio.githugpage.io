import { Link } from 'react-router-dom'
import Architecture from '../components/Architecture'
import ProjectCard from '../components/ProjectCard'
import WritingLink from '../components/WritingLink'
import { expertise, profile } from '../data/profile'
import { featuredProjects } from '../data/projects'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow hero-label"><i aria-hidden="true" /> AI Engineer</p>
            <h1>Hossein<br /> Heydari<span>.</span></h1>
            <p className="hero-lede">I build AI systems that show where their answers come from.</p>
            <p className="hero-context">LLM applications, retrieval systems, and tool-using agents for technical documents, code, and multilingual sources.</p>
            <div className="actions">
              <Link to="/#work" className="button button-primary">Explore my work <span className="arrow arrow-down" aria-hidden="true" /></Link>
              <a href={profile.github} className="button button-quiet">View GitHub <span className="arrow arrow-external" aria-hidden="true" /></a>
            </div>
          </div>
          <Architecture system="teamdocs" interactive />
        </div>
      </section>

      <section id="work" className="section container" aria-labelledby="work-heading">
        <div className="section-heading">
          <h2 id="work-heading">Selected projects</h2>
          <Link className="text-link" to="/projects">All projects <span className="arrow arrow-external" aria-hidden="true" /></Link>
        </div>
        <div className="project-showcase">
          {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="section about-section" id="about" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-layout">
            <h2 id="about-heading">About me</h2>
            <div className="about-body">
              <p className="about-intro">I’m a Computer Engineering student at Islamic Azad University. I work on the parts of AI systems that make answers easier to verify, from how documents enter an index to how a citation leads back to the source.</p>
              <div className="experience">
                <p className="eyebrow">June 2026 – Present · Volunteer</p>
                <h3>LLM workstream at VEXONOVA</h3>
                <p>I lead LLM development across open-source projects at VEXONOVA (AI Builders Iran), contributing to RAG pipelines, structured outputs, architecture, code review, and API and Docker packaging.</p>
                <a className="text-link" href={profile.organization}>VEXONOVA on GitHub <span className="arrow arrow-external" aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div className="expertise">
            <h3>Technical expertise</h3>
            <dl>
              {expertise.map(({ title, items }) => <div key={title}><dt>{title}</dt><dd>{items}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="writing-heading">
        <div className="section-heading">
          <h2 id="writing-heading">Technical writing</h2>
          <Link className="text-link" to="/writing">Writing index <span className="arrow arrow-external" aria-hidden="true" /></Link>
        </div>
        <WritingLink />
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-heading">
        <div className="container contact-inner">
          <div>
            <h2 id="contact-heading">Get in touch<span>.</span></h2>
            <p>For AI engineering work, open-source collaboration, or questions about a project.</p>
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
