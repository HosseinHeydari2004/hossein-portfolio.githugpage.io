import { Link } from 'react-router-dom'
import { diceLoss } from '../data/writing'

export default function WritingLink({ level = 'h3' }: { level?: 'h2' | 'h3' }) {
  const Heading = level

  return (
    <Link className="writing-link" to={diceLoss.path}>
      <div className="writing-illustration" aria-hidden="true">
        <svg viewBox="0 0 220 124">
          <defs>
            <pattern id="article-grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="#313937" /></pattern>
          </defs>
          <rect x="1" y="1" width="218" height="122" fill="url(#article-grid)" />
          <circle cx="92" cy="61" r="36" fill="#222e36" stroke="#a9c7eb" />
          <circle cx="128" cy="61" r="36" fill="#617448" fillOpacity=".55" stroke="#d7f991" />
          <path d="M110 30a36 36 0 0 1 0 62 36 36 0 0 1 0-62Z" fill="#d7f991" fillOpacity=".5" stroke="#d7f991" />
        </svg>
      </div>
      <div>
        <p className="eyebrow">Segmentation / Loss functions</p>
        <Heading>{diceLoss.title}</Heading>
        <p>{diceLoss.summary}</p>
      </div>
      <span className="writing-arrow arrow arrow-external" aria-hidden="true" />
    </Link>
  )
}
