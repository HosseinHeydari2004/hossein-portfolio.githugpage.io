import { useState } from 'react'

type ResearchProject = 'brain-mri-tumor-analysis' | 'rag-tutorial' | 'documind'

function Scan({ overlay }: { overlay: boolean }) {
  return (
    <div className="scan-sample">
      <img src={`${import.meta.env.BASE_URL}assets/brain-mri-sample.webp`} width="338" height="336" loading="lazy"
        alt="Grayscale brain MRI sample from the project’s BRISC classification report" />
      {overlay && <svg viewBox="0 0 338 336" aria-hidden="true">
        <path className="scan-mask" d="M170 112C185 100 204 108 212 121S215 150 202 158S174 162 163 151S158 122 170 112Z" />
        <path className="scan-box" d="M152 101H224V170H152Z M185 132H193 M189 128V136" />
      </svg>}
      <span className="scan-sweep" aria-hidden="true" />
      {overlay && <span className="scan-caption">Illustrative overlay</span>}
    </div>
  )
}

function RagGraph() {
  return (
    <svg className="research-diagram" viewBox="0 0 380 175" role="img" aria-label="Diagram showing a document split into chunks, embedded, then linked to an answer">
      <path className="diagram-link diagram-flow" pathLength="1" d="M59 86H74L93 62H123M74 86H123M74 86L93 110H123M149 62H176L203 86M149 86H203M149 110H176L203 86M251 86H305" />
      <path className="diagram-sheet" d="M25 57H49L60 68V112H25Z M36 78H50M36 88H50M36 98H46" />
      <g className="diagram-nodes">
        <rect x="123" y="55" width="26" height="14" rx="3" /><rect x="123" y="79" width="26" height="14" rx="3" /><rect x="123" y="103" width="26" height="14" rx="3" />
        <circle cx="228" cy="86" r="24" /><circle cx="228" cy="86" r="12" /><circle cx="228" cy="86" r="3" />
      </g>
      <rect x="305" y="66" width="47" height="40" rx="5" className="diagram-sheet" />
      <path className="diagram-link" d="M316 79H340 M316 88H336 M316 97H326" />
      <g className="diagram-labels">
        <text x="43" y="145">Document</text><text x="136" y="145">Chunks</text><text x="228" y="145">Vectors</text><text x="329" y="145">Answer</text>
      </g>
    </svg>
  )
}

function DocuMindDiagram() {
  return (
    <svg className="research-diagram" viewBox="0 0 380 175" role="img" aria-label="Concept diagram showing document layers, three search paths, and an evaluation panel">
      <g className="diagram-sheets">
        <rect x="34" y="52" width="53" height="61" rx="4" className="diagram-sheet" />
        <rect x="43" y="61" width="53" height="61" rx="4" className="diagram-sheet" />
        <rect x="52" y="70" width="53" height="61" rx="4" className="diagram-sheet" />
        <path className="diagram-link" d="M64 84H92M64 95H89M64 106H82" />
      </g>
      <path className="diagram-link diagram-flow" pathLength="1" d="M105 99H127L153 54H210L252 88H278M127 99H278M127 99L153 132H210L252 109H278" />
      <g className="diagram-nodes">
        <circle cx="176" cy="54" r="6" /><circle cx="176" cy="99" r="6" /><circle cx="176" cy="132" r="6" />
        <rect x="278" y="62" width="70" height="68" rx="5" />
      </g>
      <path className="diagram-link" d="M290 78H335M291 117H335M300 107V97 M312 107V91 M325 107V87" />
      <g className="diagram-labels"><text x="69" y="154">Documents</text><text x="180" y="154">Retrieval</text><text x="314" y="154">Evaluation</text></g>
    </svg>
  )
}

export default function ResearchVisual({ slug, interactive }: { slug: ResearchProject; interactive: boolean }) {
  const [overlay, setOverlay] = useState(true)
  const isMri = slug === 'brain-mri-tumor-analysis'
  const isRag = slug === 'rag-tutorial'
  return (
    <figure data-motion={interactive ? "visual" : undefined} className={`visual-study research-visual visual-${slug}`}>
      <figcaption className="architecture-caption">
        <span>{isMri ? 'BRISC MRI sample' : isRag ? 'Retrieval workflow' : 'RAG laboratory'}</span>
        {!isMri && <span>{isRag ? 'Workflow diagram' : 'Design concept'}</span>}
      </figcaption>
      <div className="research-plot">
        {isMri ? <Scan overlay={overlay} /> : isRag ? <RagGraph /> : <DocuMindDiagram />}
      </div>
      {isMri && interactive && <div className="overlay-control">
        <button type="button" aria-pressed={overlay} onClick={() => setOverlay(!overlay)}>Illustrative overlay</button>
      </div>}
    </figure>
  )
}
