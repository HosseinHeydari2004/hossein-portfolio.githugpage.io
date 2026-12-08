import { projects } from './projects.ts'
import { diceLoss } from './writing.ts'

export const pageMetadata = [
  {
    path: '/',
    title: 'Hossein Heydari | AI Engineer',
    description: 'Hossein Heydari builds source-grounded LLM and RAG applications and works with computer vision and deep learning.',
  },
  {
    path: '/projects',
    title: 'Projects | Hossein Heydari',
    description: 'Explore Brain MRI Tumor Analysis, the RAG Tutorial, DocuMind, and other applied AI engineering projects.',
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
  ...projects.map((project) => ({
    path: `/projects/${project.slug}`,
    title: `${project.title} | Hossein Heydari`,
    description: project.description,
  })),
]

export const pagesSite = 'https://hosseinheydari2004.github.io/hossein-portfolio.githugpage.io'
