import ProjectCard from '../components/ProjectCard'
import { featuredProjects, projects } from '../data/projects'

export default function Projects() {
  return (
    <section className="page container">
      <header className="page-heading">
        <h1>Projects<span>.</span></h1>
        <p>Engineering case studies and experiments in retrieval, agent workflows, and applied machine learning.</p>
      </header>
      <div className="project-showcase">
        {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} level="h2" />)}
      </div>
      <h2 className="archive-heading">Project archive</h2>
      <div className="archive-grid">
        {projects.filter((project) => !project.details).map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  )
}
