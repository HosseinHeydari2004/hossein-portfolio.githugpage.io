import { Link } from 'react-router-dom'
import DiceLoss from '../content/articles/dice-loss.mdx'
import { diceLoss } from '../data/writing'
import 'katex/dist/katex.min.css'

export default function Article() {
  return (
    <article className="page container narrow">
      <Link to="/" className="back-link"><span className="arrow arrow-back" aria-hidden="true" /> Home</Link>
      <header className="page-heading">
        <p className="eyebrow">Technical note</p>
        <h1>{diceLoss.title}</h1>
        <p>{diceLoss.summary}</p>
        <p className="project-stack">{diceLoss.tags.join(' · ')}</p>
      </header>
      <div className="prose article-body">
        <DiceLoss />
      </div>
    </article>
  )
}
