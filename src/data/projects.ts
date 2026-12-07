import { profile } from './profile.ts'

export type Project = {
  slug: string
  title: string
  field: string
  description: string
  stack: string[]
  status: string
  href?: string
  note?: string
  details?: {
    system: 'teamdocs' | 'chemlib' | 'smartdocs'
    problem: string
    role: string
    contribution: string
    approach: string
    decision: string
    validation: string
  }
}

export const projects: Project[] = [
  {
    slug: 'teamdocs-ai',
    title: 'TeamDocs AI',
    field: 'Agentic RAG',
    description: 'An engineering knowledge assistant that answers from team documentation with citations and reads GitHub issues and pull requests through MCP.',
    stack: ['Python', 'LangChain', 'ChromaDB', 'GitHub MCP', 'FastAPI'],
    status: 'Prototype · Live validation pending',
    href: `${profile.github}/TeamDocs-AI`,
    details: {
      system: 'teamdocs',
      problem: 'An engineering question can span a runbook, a pull request, and an issue thread. Teammates need a way to find the relevant evidence and see where an answer came from.',
      role: 'Built the retrieval assistant and integrated read-only GitHub MCP.',
      decision: 'Combining lexical and semantic retrieval lets exact technical terms and paraphrased questions use complementary search signals. Read-only MCP tools keep repository writes outside the assistant’s scope.',
      contribution: 'Built the document-grounded assistant and integrated a read-only GitHub MCP agent to help developers find answers across runbooks, repository documentation, issues, and pull requests.',
      approach: 'A main agent routes questions to document search, GitHub, or both. The retrieval pipeline combines dense search and BM25 with reciprocal rank fusion. Citation markers link each answer to retrieved passages. The GitHub integration limits tools to read-only operations.',
      validation: 'The repository documents local integration checks and a DeepEval run that exposed weaknesses in retrieval relevance. Live model-provider integration and end-to-end checks against GitHub with valid credentials remain pending.',
    },
  },
  {
    slug: 'chemlib-ai',
    title: 'ChemLib AI',
    field: 'Multilingual RAG',
    description: 'A chemistry library assistant that searches Persian and English sources, including scanned books, and answers with book and page citations.',
    stack: ['BGE-M3', 'ChromaDB', 'FastAPI', 'NiceGUI', 'Docker'],
    status: 'University demo · Mock-based tests',
    href: `${profile.organization}/ChemLib-AI`,
    details: {
      system: 'chemlib',
      problem: 'Chemistry references are split across Persian and English sources, and scanned books often lack searchable text. Students need an answer they can verify against its original book and page.',
      role: 'Led the volunteer LLM workstream and co-developed the library assistant.',
      decision: 'The ingestion pipeline prefers the existing text layer and uses OCR when a page needs it. A relevance threshold lets the system withhold an answer when retrieval evidence is weak.',
      contribution: 'Led the volunteer LLM workstream and contributed to the design and development of the library assistant.',
      approach: 'The ingestion pipeline uses a PDF’s text layer where available and runs OCR on scanned pages. Local BGE-M3 embeddings feed a Chroma index. A relevance threshold gates generation, source comparisons retrieve from each book independently, and private uploads have a session-only mode.',
      validation: 'The repository documents a university demo and pytest coverage using mocks. The current NiceGUI app uses the retrieval and ingestion layers directly. FastAPI provides a separate interface for external clients.',
    },
  },
  {
    slug: 'smartdocs-rag',
    title: 'SmartDocs-RAG',
    field: 'Metadata-aware search',
    description: 'A document search project that narrows retrieval by source metadata to answer questions across PDFs, Word documents, Markdown, and scans.',
    stack: ['LangChain', 'ChromaDB', 'Tesseract', 'FastAPI', 'Streamlit'],
    status: 'Implemented · Local setup documented',
    href: `${profile.github}/SmartDocs-RAG`,
    details: {
      system: 'smartdocs',
      problem: 'Mixed document collections frequently contain similar passages in different files. A question about a specific source needs a way to narrow the search and show which document was used.',
      role: 'Published the ingestion and retrieval project, FastAPI service, and Streamlit interface.',
      decision: 'Keeping source metadata on each chunk lets callers narrow retrieval without losing the connection between a passage and its source. That same metadata supports source attribution in answers.',
      contribution: 'Published a document ingestion and retrieval project with a FastAPI backend and a Streamlit interface.',
      approach: 'Ingested chunks retain metadata such as filename, page, or heading. Hugging Face embeddings and Chroma support similarity search with optional metadata filters. Tesseract handles scanned material, and the answer includes supporting sources.',
      validation: 'The repository includes Docker and local setup instructions. The API is designed around one worker because background job state and the session API key live in process memory.',
    },
  },
  {
    slug: 'safety-monitoring',
    title: 'Safety Monitoring System',
    field: 'Computer vision & LLMs',
    description: 'An open-source workplace safety prototype that pairs YOLOv8 detections with a rules engine and an LLM reporting layer.',
    stack: ['YOLOv8', 'OpenCV', 'FastAPI'],
    status: 'Team prototype',
    href: `${profile.organization}/IAI-001-Safety-Monitoring-System`,
  },
  {
    slug: 'ml-lablator',
    title: 'Data Science Laboratory',
    field: 'Applied machine learning',
    description: 'A Streamlit interface for exploring tabular data, configuring preprocessing and training pipelines, and comparing model results.',
    stack: ['Streamlit', 'Pandas', 'scikit-learn'],
    status: 'Implemented',
    href: `${profile.github}/Data-Science-Laboratory`,
  },
  {
    slug: 'kidney-stone-segmentation',
    title: 'Kidney-Stone Segmentation',
    field: 'Computer vision',
    description: 'A team experiment with U-Net and U-Net++ that explored Dice and combined loss functions for a small foreground class.',
    stack: ['U-Net', 'U-Net++', 'Dice Loss'],
    status: 'Team experiment',
    note: '/notes/dice-loss',
  },
  {
    slug: 'rice-classification',
    title: 'Rice Grain Classification',
    field: 'Computer vision',
    description: 'A PyTorch CNN for five rice varieties, with a FastAPI inference service, a Streamlit demo, and classical computer vision analysis.',
    stack: ['PyTorch', 'OpenCV', 'FastAPI'],
    status: 'Implemented · Demo in repository',
    href: `${profile.github}/rice-grain-classification`,
  },
  {
    slug: 'diabetes-prediction',
    title: 'Diabetes Prediction',
    field: 'Applied machine learning',
    description: 'A modeling exercise covering exploratory analysis, feature engineering, training, and evaluation.',
    stack: ['scikit-learn', 'Pandas'],
    status: 'Practice project',
    href: `${profile.github}/Diabetes`,
  },
  {
    slug: 'house-price',
    title: 'House Price Prediction',
    field: 'Applied machine learning',
    description: 'A regression exercise using XGBoost, feature engineering, and hyperparameter tuning.',
    stack: ['XGBoost', 'scikit-learn'],
    status: 'Portfolio archive',
  },
]

export const featuredProjects = projects.filter((project) => project.details)
