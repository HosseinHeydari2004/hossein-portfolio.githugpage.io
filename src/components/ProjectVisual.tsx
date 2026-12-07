import { useState } from 'react'
import type { Project } from '../data/projects'
import Architecture from './Architecture'

export default function ProjectVisual({ project, interactive = false }: { project: Project; interactive?: boolean }) {
  const [overlay, setOverlay] = useState(true)
  if (project.details) return <Architecture system={project.details.system} interactive={interactive && project.details.system === 'teamdocs'} />
  if (project.slug === 'kidney-stone-segmentation' || project.slug === 'safety-monitoring' || project.slug === 'rice-classification') {
    const medical = project.slug === 'kidney-stone-segmentation'
    const safety = project.slug === 'safety-monitoring'
    return (
      <figure className={`visual-study visual-${project.slug}`}>
        <figcaption className="architecture-caption"><span>{medical ? 'Segmentation' : safety ? 'Object detection' : 'Image classification'}</span><span>Illustration</span></figcaption>
        <div className="visual-study-plot">
          <svg viewBox="0 0 360 160" aria-hidden="true">
            {medical ? <>
              <ellipse cx="180" cy="80" rx="122" ry="62" className="visual-outer" />
              <path className="visual-object" d="M92 66 Q95 42 122 40 Q148 38 151 61 Q151 72 135 82 Q131 87 133 102 Q115 118 101 106 Q86 91 92 66Z M268 66 Q265 42 238 40 Q212 38 209 61 Q209 72 225 82 Q229 87 227 102 Q245 118 259 106 Q274 91 268 66Z" />
              <circle cx="180" cy="103" r="13" className="visual-outer" />
              {overlay && <g className="visual-overlay"><path d="M235 70 Q250 66 252 78 Q249 89 238 86 Q230 83 235 70Z" /><path d="M253 79H291L311 60" fill="none" /></g>}
            </> : safety ? <>
              <path className="visual-outer" d="M22 124H338 M59 124V44H301V124 M87 44V124 M273 44V124 M59 63H301 M141 124L155 99H207L222 124" fill="none" />
              <g className="visual-object"><circle cx="123" cy="68" r="10" /><path d="M110 118V90L115 80H132L137 90V118H128V101H120V118Z" /><circle cx="233" cy="78" r="8" /><path d="M221 117V96L226 88H240L245 98V117H238V104H229V117Z" /></g>
              {overlay && <g className="visual-overlay"><rect x="101" y="51" width="46" height="73" rx="3" /><rect x="213" y="63" width="42" height="61" rx="3" /></g>}
            </> : <>
              <ellipse cx="109" cy="81" rx="47" ry="52" className="visual-outer" />
              <g className="visual-object"><ellipse cx="103" cy="64" rx="6" ry="22" transform="rotate(32 103 64)" /><ellipse cx="124" cy="94" rx="6" ry="22" transform="rotate(43 124 94)" /><ellipse cx="96" cy="99" rx="5" ry="18" transform="rotate(-32 96 99)" /></g>
              <path d="M157 81H198M198 81L226 35M198 81L226 58M198 81H226M198 81L226 104M198 81L226 127" fill="none" className="visual-outer" />
              {[35, 58, 81, 104, 127].map((y) => <rect key={y} x="228" y={y - 5} width="56" height="10" rx="3" className={y === 58 ? 'visual-overlay' : 'visual-object'} />)}
            </>}
          </svg>
        </div>
        {interactive && (medical || safety) && <div className="overlay-control"><button type="button" aria-pressed={overlay} onClick={() => setOverlay(!overlay)}>{medical ? 'Segmentation overlay' : 'Detection overlay'}</button></div>}
      </figure>
    )
  }
  const lab = project.slug === 'ml-lablator'
  const diabetes = project.slug === 'diabetes-prediction'
  const label = lab ? 'Tabular data' : diabetes ? 'Classification workflow' : 'Regression workflow'
  return (
    <figure className={`visual-study visual-${project.slug}`}>
      <figcaption className="architecture-caption"><span>{label}</span><span>Illustration</span></figcaption>
      <div className="visual-study-plot">
        <svg viewBox="0 0 360 160" aria-hidden="true">
          {lab ? <>
            <rect x="77" y="37" width="207" height="87" rx="8" className="visual-outer" />
            <path d="M78 59H283M78 80H283M78 102H283M131 37V124M183 37V124M233 37V124" fill="none" className="visual-outer" />
            <path d="M88 50H116M144 50H170M195 50H219M244 50H273M99 70H117M153 90H170M197 111H220" className="visual-overlay" />
          </> : diabetes ? <>
            <path d="M74 49H139L175 80H209M74 81H175M74 113H139L175 80M209 80L253 58M209 80L253 104" fill="none" className="visual-outer" />
            {[49, 81, 113].map((y) => <circle key={y} cx="74" cy={y} r="8" className="visual-object" />)}
            <rect x="163" y="68" width="46" height="24" rx="5" className="visual-object" />
            <circle cx="257" cy="58" r="13" className="visual-overlay" /><circle cx="257" cy="104" r="13" className="visual-object" />
          </> : <>
            <path d="M76 37V119H287" fill="none" className="visual-outer" />
            <path d="M86 109L131 109V93H174V77H221V64H254V49H280" fill="none" className="visual-overlay" />
            {[[108,108],[128,99],[148,100],[168,90],[186,80],[211,80],[229,59],[253,63],[269,44]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="3" className="visual-object" />)}
          </>}
        </svg>
      </div>
    </figure>
  )
}
