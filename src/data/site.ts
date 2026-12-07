import { featuredProjects } from './projects.ts'
import { diceLoss } from './writing.ts'

export const pageMetadata = [
  {
    path: '/',
    title: 'Hossein Heydari | AI Engineer',
    description: 'Hossein Heydari builds LLM applications, retrieval systems, and AI agents with traceable sources.',
  },
  {
    path: '/projects',
    title: 'Projects | Hossein Heydari',
    description: 'Explore TeamDocs AI, ChemLib AI, SmartDocs-RAG, and selected applied machine learning projects.',
  },
  {
    path: '/writing',
    title: 'Writing | Hossein Heydari',
    description: 'Technical notes from Hossein Heydari’s machine learning and AI engineering projects.',
  },
  {
    path: diceLoss.path,
    title: `${diceLoss.title} | Hossein Heydari`,
    description: diceLoss.summary,
  },
  ...featuredProjects.map((project) => ({
    path: `/projects/${project.slug}`,
    title: `${project.title} | Hossein Heydari`,
    description: project.description,
  })),
]

export const pagesSite = 'https://hosseinheydari2004.github.io/hossein-portfolio.githugpage.io'
