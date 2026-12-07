import ProjectCard from '../components/ProjectCard'
import { featuredProjects, projects } from '../data/projects'

export default function Projects() {
  return (
    <section className="page container">
      <header className="page-heading">
        <h1>Projects</h1>
        <p>Document retrieval, agent workflows, and applied machine learning.</p>
      </header>
      <div className="feature-grid">
        {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
      <h2 className="archive-heading">More projects</h2>
      <div className="archive-grid">
        {projects.filter((project) => !project.details).map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  )
}
