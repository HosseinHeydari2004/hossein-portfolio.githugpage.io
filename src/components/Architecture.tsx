import { useState } from 'react'

type System = 'teamdocs' | 'chemlib' | 'smartdocs'
type Branch = 'both' | 'docs' | 'github'

const labels = {
  teamdocs: 'TeamDocs AI',
  chemlib: 'ChemLib AI',
  smartdocs: 'SmartDocs-RAG',
}

const branchNotes: Record<Branch, string> = {
  both: 'The router can use both sources when a question spans team docs and GitHub.',
  docs: 'Dense search and BM25 retrieve passages. Citation markers connect the answer to those passages.',
  github: 'The GitHub MCP agent reads repository context, issues and pull requests with read-only tools.',
}

function Node({ x, y, w = 166, label, sub, active }: {
  x: number; y: number; w?: number; label: string; sub: string; active?: boolean
}) {
  return (
    <g className={active ? 'system-node system-node-active' : 'system-node'}>
      <rect x={x} y={y} width={w} height="50" rx="4" />
      <text x={x + w / 2} y={y + 21} textAnchor="middle">{label}</text>
      <text className="system-sub" x={x + w / 2} y={y + 38} textAnchor="middle">{sub}</text>
    </g>
  )
}

const teamDocsRoutes = {
  docs: { input: 'M210 78 V94 H111 V115', answer: 'M111 165 V185 H210 V207', activeClass: 'route-docs' },
  github: { input: 'M210 78 V94 H309 V115', answer: 'M309 165 V185 H210 V207', activeClass: 'route-github' },
}

function TeamDocs({ branch, animated, run }: { branch: Branch; animated: boolean; run: number }) {
  const routes = Object.entries(teamDocsRoutes)

  return (
    <svg viewBox="0 0 420 280" className="system-svg route-diagram" role="img" aria-label="Query router branches to hybrid document retrieval and read-only GitHub MCP, then returns answers with source references.">
      {routes.map(([id, route]) => {
        const active = branch === 'both' || branch === id
        return (
          <g key={id} className={route.activeClass}>
            <path className="route-track" d={route.input} />
            <path className="route-track" d={route.answer} />
            {active && <g className="route-active" data-active-route={id}>
              <path className="route-lit" d={route.input} />
              <path className="route-lit" d={route.answer} />
              {animated && <g key={run} className="route-pulses">
                <path className="route-pulse" pathLength="1" d={route.input} />
                <path className="route-pulse route-return" pathLength="1" d={route.answer} />
              </g>}
            </g>}
          </g>
        )
      })}
      <Node x={127} y={28} label="Query router" sub="Engineering question" active />
      <Node x={28} y={115} label="Hybrid retrieval" sub="Dense search + BM25" active={branch !== 'github'} />
      <Node x={226} y={115} label="GitHub MCP" sub="Read-only tools" active={branch !== 'docs'} />
      <Node x={127} y={207} label="Grounded answer" sub="Source references" active />
    </svg>
  )
}

function ChemLib() {
  return (
    <svg viewBox="0 0 420 280" className="system-svg" role="img" aria-label="Persian and English text and scanned pages pass through text extraction or OCR. BGE-M3 and Chroma retrieve evidence, and a relevance check gates answers with book and page citations.">
      <g className="system-wire">
        <path d="M111 74 V93 H210 V113 M309 74 V93 H210 M210 163 V184 H111 V204 M194 229 H226" />
      </g>
      <g className="system-flow"><path d="M111 74 V93 H210 V113 M309 74 V93 H210 M210 163 V184 H111 V204 M194 229 H226" /></g>
      <Node x={28} y={24} label="Persian + English" sub="PDF text layer" />
      <Node x={226} y={24} label="Scanned pages" sub="OCR" />
      <Node x={127} y={113} label="Multilingual index" sub="BGE-M3 → Chroma" active />
      <Node x={28} y={204} label="Relevance check" sub="Withhold weak answers" />
      <Node x={226} y={204} label="Grounded answer" sub="Book + page citations" active />
    </svg>
  )
}

function SmartDocs() {
  return (
    <svg viewBox="0 0 420 280" className="system-svg" role="img" aria-label="PDF, Word, Markdown and scans are ingested into chunks with source metadata. A filtered vector search retrieves passages for answers with source references.">
      <g className="system-wire">
        <path d="M210 71 V99 H111 V116 M210 99 H309 V116 M111 166 V193 H210 V209 M309 166 V193 H210" />
      </g>
      <g className="system-flow"><path d="M210 71 V99 H111 V116 M111 166 V193 H210 V209 M309 166 V193 H210" /></g>
      <Node x={117} y={21} w={186} label="Document intake" sub="PDF · Word · Markdown · scans" />
      <Node x={28} y={116} label="Vector search" sub="Embeddings + Chroma" active />
      <Node x={226} y={116} label="Metadata filter" sub="File · page · heading" />
      <Node x={127} y={209} label="Answer + sources" sub="Retrieved document passages" active />
    </svg>
  )
}

export default function Architecture({ system, interactive = false }: { system: System; interactive?: boolean }) {
  const [branch, setBranch] = useState<Branch>('both')
  const [run, setRun] = useState(0)

  function replay(route: Branch) {
    setBranch(route)
    setRun((current) => current + 1)
  }

  return (
    <figure className={`architecture architecture-${system}${interactive ? ' architecture-interactive' : ''}`}>
      <figcaption className="architecture-caption">
        <span><i aria-hidden="true" /> {labels[system]}</span>
        <span>{interactive ? 'Routing walkthrough' : 'System architecture'}</span>
      </figcaption>
      <div className="architecture-plot">
        {system === 'teamdocs' && <TeamDocs branch={branch} animated={interactive} run={run} />}
        {system === 'chemlib' && <ChemLib />}
        {system === 'smartdocs' && <SmartDocs />}
      </div>
      {interactive && (
        <div className="architecture-controls">
          <div className="route-controls" role="group" aria-label="Choose retrieval context">
            <button type="button" aria-pressed={branch === 'both'} onClick={() => replay('both')}>Both sources</button>
            <button type="button" aria-pressed={branch === 'docs'} onClick={() => replay('docs')}>Documents</button>
            <button type="button" aria-pressed={branch === 'github'} onClick={() => replay('github')}>GitHub</button>
            <button type="button" className="route-replay" onClick={() => replay(branch)}>Replay signal</button>
          </div>
          <p aria-live="polite">{branchNotes[branch]}</p>
        </div>
      )}
    </figure>
  )
}
