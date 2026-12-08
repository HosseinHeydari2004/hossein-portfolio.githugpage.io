import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { expertise, experience } from '../data/profile'
import { projects } from '../data/projects'

const prompts = ['Which projects use PyTorch?', 'What is his RAG experience?', 'How can I contact him?']
type Answer = { copy: string; links: { label: string; to: string }[] }

function answer(question: string): Answer {
  const query = question.toLowerCase()
  if (/contact|email|linkedin|telegram|hire|resume/.test(query)) return {
    copy: 'Use the contact section to email Hossein, find his professional profiles, or download his resume.',
    links: [{ label: 'Contact and resume', to: '/#contact' }],
  }
  if (/vexonova|volunteer|experience/.test(query) && !/rag|llm/.test(query)) return {
    copy: `${experience.title} at ${experience.organization} since ${experience.start}. ${experience.summary}`,
    links: [{ label: 'Experience', to: '/#experience' }],
  }
  const byName = projects.filter((project) => query.includes(project.title.toLowerCase()) ||
    (project.slug === 'rag-tutorial' && /rag tutorial/.test(query)) ||
    (project.slug === 'brain-mri-tumor-analysis' && /brain mri/.test(query)))
  const byTechnology = projects.filter((project) => project.stack.some((tech) => query.includes(tech.toLowerCase())))
  const matches = byName.length ? byName : byTechnology.length ? byTechnology : projects.filter((project) =>
    (/rag|retrieval|llm/.test(query) && (/rag|retrieval/i.test(project.field) || project.slug === 'safety-monitoring' && /llm/.test(query))) ||
    (/medical|segmentation|\bmri\b/.test(query) && ['brain-mri-tumor-analysis', 'kidney-stone-segmentation'].includes(project.slug)) ||
    (/vision|\bcv\b/.test(query) && /vision/i.test(project.field)))
  if (matches.length) return {
    copy: matches.map((project) => `${project.title}. ${project.description}`).join(' '),
    links: matches.map((project) => ({ label: project.title, to: `/projects/${project.slug}/` })),
  }
  if (/skill|expertise|strength/.test(query)) return {
    copy: `The portfolio covers ${expertise.map(({ title }) => title).join(', ')}.`,
    links: [{ label: 'Technical expertise', to: '/#expertise' }],
  }
  if (/education|study|university|degree/.test(query)) return {
    copy: 'Hossein is pursuing a B.Sc. in Computer Engineering at Islamic Azad University, expected in 2027.',
    links: [{ label: 'About Hossein', to: '/#about' }],
  }
  return { copy: 'I couldn’t find an answer in the portfolio. Try a project name, a technology, or one of the suggested questions.', links: [] }
}

export default function PortfolioAssistant() {
  const dialog = useRef<HTMLDialogElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const [question, setQuestion] = useState('')
  const [result, setResult] = useState<Answer>()
  const [asked, setAsked] = useState('')

  function ask(value: string) {
    const cleaned = value.trim()
    if (!cleaned) return
    setAsked(cleaned)
    setResult(answer(cleaned))
    setQuestion('')
  }

  return (
    <>
      <button ref={launcher} type="button" className="assistant-launch button button-quiet" onClick={() => dialog.current?.showModal()}>
        <span aria-hidden="true">✦</span> Ask Hossein.AI
      </button>
      <dialog ref={dialog} className="assistant-dialog" aria-labelledby="assistant-title" onClose={() => {
        if (document.contains(launcher.current)) launcher.current?.focus()
      }}>
        <div className="assistant-heading">
          <div><h2 id="assistant-title">Ask Hossein.AI</h2><p>Search the portfolio’s project and profile information.</p></div>
          <button type="button" aria-label="Close assistant" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className="assistant-prompts" aria-label="Suggested questions">
          {prompts.map((prompt) => <button key={prompt} type="button" onClick={() => ask(prompt)}>{prompt}</button>)}
        </div>
        <div className="assistant-result" aria-live="polite">
          {result && <><p className="asked-question">{asked}</p><p>{result.copy}</p>
            {result.links.length > 0 && <ul>{result.links.map(({ label, to }) => <li key={to}><Link className="text-link" to={to} onClick={() => dialog.current?.close()}>{label} <span className="arrow" aria-hidden="true" /></Link></li>)}</ul>}
          </>}
        </div>
        <form className="assistant-form" onSubmit={(event) => { event.preventDefault(); ask(question) }}>
          <label className="sr-only" htmlFor="portfolio-query">Ask a portfolio question</label>
          <input id="portfolio-query" value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={240} placeholder="Ask a portfolio question…" required />
          <button type="submit" className="button button-primary">Send</button>
        </form>
      </dialog>
    </>
  )
}
