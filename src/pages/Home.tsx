import { Link } from 'react-router-dom'
import { useCallback, useEffect, useRef } from 'react'
import Expertise from '../components/Expertise'
import NeuralCore from '../components/NeuralCore'
import PortfolioAssistant from '../components/PortfolioAssistant'
import ProjectCard from '../components/ProjectCard'
import ResumeLink from '../components/ResumeLink'
import WritingLink from '../components/WritingLink'
import { education, experience, profile } from '../data/profile'
import { featuredProjects, visionProjects } from '../data/projects'

function Arrow({ direction = 'external' }: { direction?: 'external' | 'down' }) {
  return <span aria-hidden="true" className={`arrow arrow-${direction}`} />
}

export default function Home() {
  const content = useRef<HTMLDivElement>(null)
  const updateCoreTrace = useCallback((progress: number) => {
    content.current?.style.setProperty('--core-progress', String(progress))
  }, [])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('in-view')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12 })
    content.current?.querySelectorAll('[data-reveal]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="home" ref={content}>
      <section className="hero" aria-labelledby="home-heading">
        <div className="container">
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="eyebrow hero-label"><i aria-hidden="true" /> <span className="hero-name">{profile.name}</span><span className="hero-separator" aria-hidden="true" /> AI Engineer</p>
              <h1 id="home-heading"><span>I build</span>{' '}<span>intelligent</span>{' '}<span>systems.</span></h1>
              <p className="hero-context">I work on computer vision, deep learning, and LLM applications that retrieve evidence and show their sources.</p>
              <div className="actions">
                <Link to="/#work" className="button button-primary magnetic">Explore projects <Arrow direction="down" /></Link>
                <ResumeLink className="button button-quiet magnetic" />
              </div>
              <div className="hero-secondary"><a href={profile.github}>GitHub <Arrow /></a><Link to="/#contact">Contact <Arrow /></Link></div>
            </div>
            <NeuralCore onScrollProgress={updateCoreTrace} />
          </div>
          <span className="hero-depth-trace" aria-hidden="true" />
          <div className="hero-edge">
            <Link to="/#work"><span aria-hidden="true">↓</span> Scroll to work</Link>
            <span className="system-status"><i aria-hidden="true" /> System online</span>
          </div>
        </div>
      </section>

      <section id="work" className="section container work-section" aria-labelledby="work-heading" data-reveal>
        <svg className="work-trace" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="work-trace-base" d="M804 0 V27 Q804 48 776 48 H536 Q500 48 500 76 V100" />
          <path className="work-trace-signal" pathLength="1" d="M804 0 V27 Q804 48 776 48 H536 Q500 48 500 76 V100" />
        </svg>
        <div className="section-heading">
          <h2 id="work-heading">Selected work<span>.</span></h2>
          <Link className="text-link" to="/projects/">All projects <Arrow /></Link>
        </div>
        <div className="project-showcase home-showcase">
          {[...featuredProjects, ...visionProjects].map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="section about-section" id="about" aria-labelledby="about-heading" data-reveal>
        <div className="container about-layout">
          <div>
            <h2 id="about-heading">About me<span>.</span></h2>
            <p className="about-intro">I’m a Computer Engineering student at Islamic Azad University. I work on the parts of AI systems that make answers easier to verify, from how documents enter an index to how a citation leads back to the source.</p>
            <p className="about-education">{education}</p>
          </div>
          <div className="about-visual" aria-hidden="true"><div /><div /><div /></div>
        </div>
      </section>

      <Expertise />

      <section id="experience" className="section experience-section" aria-labelledby="experience-heading" data-reveal>
        <div className="container">
          <div className="section-heading"><h2 id="experience-heading">Experience<span>.</span></h2></div>
          <div className="timeline">
            <p className="eyebrow"><time dateTime="2026-06">{experience.start}</time> – Present · {experience.type}</p>
            <article>
              <p className="eyebrow">{experience.organization}</p>
              <h3>{experience.title}</h3>
              <p>{experience.summary}</p>
              <details><summary>Responsibilities</summary><ul>{experience.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></details>
              <a className="text-link" href={profile.organization}>Vexonova on GitHub <Arrow /></a>
            </article>
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="writing-heading" data-reveal>
        <div className="section-heading"><h2 id="writing-heading">Technical writing<span>.</span></h2><Link className="text-link" to="/writing/">Writing index <Arrow /></Link></div>
        <WritingLink />
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-heading">
        <div className="container contact-inner">
          <div>
            <h2 id="contact-heading">Let’s build<br />what’s next<span>.</span></h2>
            <p>For AI engineering work, open-source collaboration, or questions about a project.</p>
            <div className="actions"><a className="button button-primary" href={`mailto:${profile.email}`}>Email me <Arrow /></a><ResumeLink /></div>
          </div>
          <div><ul className="contact-links">
            <li><a href={profile.github}>GitHub <Arrow /></a></li>
            <li><a href={profile.linkedin}>LinkedIn <Arrow /></a></li>
            <li><a href={profile.telegram}>Telegram <Arrow /></a></li>
          </ul><PortfolioAssistant /></div>
        </div>
      </section>
    </div>
  )
}
