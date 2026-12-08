import { useState } from 'react'
import { Link } from 'react-router-dom'
import { expertise } from '../data/profile'
import { projects } from '../data/projects'

const clusters = [
  { label: 'LLM engineering', x: 24, y: 17, related: ['teamdocs-ai', 'chemlib-ai'] },
  { label: 'RAG & retrieval', x: 76, y: 17, related: ['documind', 'rag-tutorial', 'teamdocs-ai', 'chemlib-ai'] },
  { label: 'Agents & MCP', x: 19, y: 50, related: ['teamdocs-ai'] },
  { label: 'Document AI', x: 81, y: 50, related: ['documind', 'chemlib-ai', 'smartdocs-rag'] },
  { label: 'Backend', x: 24, y: 83, related: ['smartdocs-rag', 'safety-monitoring'] },
  { label: 'Vision & ML', x: 76, y: 83, related: ['brain-mri-tumor-analysis', 'safety-monitoring', 'kidney-stone-segmentation'] },
]

const technologyProjects: Record<string, string[]> = {
  LangChain: ['teamdocs-ai', 'smartdocs-rag'],
  'Hugging Face Transformers': ['safety-monitoring'],
  'Pydantic structured outputs': ['chemlib-ai', 'teamdocs-ai'],
  'Dense search': ['teamdocs-ai', 'smartdocs-rag'],
  BM25: ['teamdocs-ai'],
  'reciprocal rank fusion': ['teamdocs-ai'],
  ChromaDB: ['teamdocs-ai', 'chemlib-ai', 'smartdocs-rag'],
  'Query routing': ['teamdocs-ai'],
  'read-only GitHub MCP tools': ['teamdocs-ai'],
  'Multilingual embeddings': ['chemlib-ai'],
  'BGE-M3': ['chemlib-ai'],
  OCR: ['chemlib-ai', 'smartdocs-rag'],
  'document ingestion': ['documind', 'rag-tutorial', 'teamdocs-ai', 'chemlib-ai', 'smartdocs-rag'],
  Python: ['teamdocs-ai', 'smartdocs-rag', 'rice-classification'],
  FastAPI: ['teamdocs-ai', 'chemlib-ai', 'smartdocs-rag', 'safety-monitoring', 'rice-classification'],
  pytest: ['chemlib-ai'],
  Docker: ['teamdocs-ai', 'chemlib-ai', 'smartdocs-rag', 'rice-classification'],
  PyTorch: ['brain-mri-tumor-analysis', 'rice-classification'],
  'scikit-learn': ['ml-lablator', 'diabetes-prediction'],
  OpenCV: ['brain-mri-tumor-analysis', 'safety-monitoring', 'rice-classification'],
}

export default function Expertise() {
  const [selected, setSelected] = useState(1)
  const [preview, setPreview] = useState<number | null>(null)
  const [tech, setTech] = useState<{ cluster: number; label: string } | null>(null)
  const active = preview ?? selected
  const selectedTech = tech?.cluster === active ? tech.label : null
  const relatedSlugs = selectedTech ? technologyProjects[selectedTech] : clusters[active].related
  const related = projects.filter((project) => relatedSlugs?.includes(project.slug))

  return (
    <section id="expertise" className="section container" aria-labelledby="expertise-heading">
      <div className="section-heading"><h2 id="expertise-heading">Technical expertise</h2></div>
      <div className="expertise-layout">
        <div className="constellation" role="group" aria-label="Explore skill areas" onPointerLeave={() => setPreview(null)}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {clusters.map(({ label, x, y }, i) => <line key={label} x1={50} y1={50} x2={x} y2={y} className={i === active ? 'node-active' : ''} />)}
          </svg>
          <span className="constellation-center">AI</span>
          {clusters.map(({ label, x, y }, i) => (
            <button type="button" key={label} style={{ left: `${x}%`, top: `${y}%` }}
              aria-pressed={i === selected} aria-controls="skill-detail"
              className={i === active ? 'node-active' : ''}
              onPointerEnter={(event) => { if (event.pointerType !== 'touch') setPreview(i) }}
              onFocus={() => setPreview(i)} onBlur={() => setPreview(null)}
              onClick={() => { setSelected(i); setPreview(null); setTech(null) }}
            >{label}</button>
          ))}
        </div>
        <div id="skill-detail" className="skill-detail" aria-live="polite">
          <h3>{expertise[active].title}</h3>
          <ul className="tech-tags skill-tags">{expertise[active].items.split(', ').map((item) => <li key={item}>
            {technologyProjects[item] ? <button type="button" aria-pressed={selectedTech === item} aria-controls="skill-projects" onClick={() => {
              setSelected(active)
              setPreview(null)
              setTech(selectedTech === item ? null : { cluster: active, label: item })
            }}>{item}</button> : item}
          </li>)}</ul>
          <p className="eyebrow">Related work</p>
          <ul id="skill-projects" className="skill-links">
            {related.map((project) => <li key={project.slug}><Link className="text-link" to={`/projects/${project.slug}/`}>{project.title} <span className="arrow" aria-hidden="true" /></Link></li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
