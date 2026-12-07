import { Link } from 'react-router-dom'
import DiceLoss from '../content/articles/dice-loss.mdx'
import { diceLoss } from '../data/writing'
import 'katex/dist/katex.min.css'

export default function Article() {
  return (
    <article className="page container article">
      <Link to="/writing" className="back-link"><span className="arrow arrow-back" aria-hidden="true" /> All writing</Link>
      <header className="page-heading">
        <p className="eyebrow">Technical note / Computer vision</p>
        <h1>{diceLoss.title}</h1>
        <p>{diceLoss.summary}</p>
        <p className="byline">Hossein Heydari <span>{diceLoss.tags.join(' / ')}</span></p>
      </header>
      <div className="article-layout">
        <aside className="article-index">
          <nav aria-label="Article sections">
            <p className="eyebrow">On this page</p>
            <a href="#dice-coefficient">The Dice coefficient</a>
            <a href="#combo-loss">Combining Dice and cross-entropy</a>
          </nav>
        </aside>
        <div className="article-body">
          <DiceLoss />
        </div>
      </div>
    </article>
  )
}
