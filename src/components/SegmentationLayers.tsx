import { useState } from 'react'

const kidney = 'M206 66 C219 52 247 53 259 65 C270 77 259 96 242 103 C228 109 217 104 216 94 C215 89 223 85 228 81 C229 76 221 74 214 77 C207 81 200 75 206 66Z'
const region = 'M236 69 C244 64 253 69 254 76 C253 84 247 88 241 85 C234 82 231 75 236 69Z'

function Layer({ kind }: { kind: 'scan' | 'mask' | 'result' }) {
  const anatomy = kind !== 'mask'
  return (
    <svg viewBox="0 0 360 160" aria-hidden="true">
      <g className="scan-fiducials">
        <path d="M37 27v-8h14M323 27v-8h-14M37 133v8h14M323 133v8h-14" />
        <path d="M171 19h18M180 14v10M171 141h18M180 136v10" />
      </g>
      {anatomy && <g className="scan-anatomy">
        <path className="scan-body" d="M52 80C53 51 84 36 131 31C151 29 167 39 180 39C193 39 209 29 229 31C276 36 307 51 308 80C309 107 278 125 231 128C204 130 193 122 180 120C167 122 156 130 129 128C82 125 51 107 52 80Z" />
        <path className="scan-contours" d="M70 83C77 59 104 46 138 47C154 49 169 53 180 53C191 53 206 49 222 47C256 46 283 59 290 83C277 111 244 117 221 115M70 83C83 111 116 117 139 115M157 57Q180 62 203 57M141 108Q159 92 165 82M219 108Q201 92 195 82" />
        <path className="scan-organ" d={kidney} />
        <path className="scan-organ" d={kidney} transform="translate(360 0) scale(-1 1)" />
        <circle className="scan-organ" cx="180" cy="96" r="13" />
        <circle className="scan-contours" cx="180" cy="96" r="6" />
        <path className="scan-contours" d="M97 91q12 11 26 17M263 91q-12 11-26 17M209 73q12-9 24-10M151 73q-12-9-24-10" />
      </g>}
      {kind !== 'scan' && <g className="scan-region">
        <path d={region} />
        <path className="scan-callout" d="m252 70 17-11h29" />
        <circle cx="298" cy="59" r="2" />
      </g>}
    </svg>
  )
}

export default function SegmentationLayers({ interactive }: { interactive: boolean }) {
  const [stacked, setStacked] = useState(false)
  const [overlay, setOverlay] = useState(true)

  return (
    <figure className="visual-study visual-kidney-stone-segmentation segmentation-study">
      <figcaption className="architecture-caption"><span>Segmentation</span><span>Conceptual scan</span></figcaption>
      <div className={`visual-study-plot scan-stage${interactive ? ' scan-stage-exploded' : ''}${stacked ? ' scan-stage-stacked' : ''}${overlay ? '' : ' scan-stage-unmasked'}`}>
        <div className="scan-volume" aria-hidden="true">
          <div className="scan-plane scan-plane-input"><Layer kind="scan" /></div>
          <div className="scan-plane scan-plane-mask"><Layer kind="mask" /></div>
          <div className="scan-plane scan-plane-output"><Layer kind={overlay ? 'result' : 'scan'} /></div>
        </div>
      </div>
      {interactive && <div className="overlay-control scan-controls">
        <div role="group" aria-label="Segmentation view">
          <button type="button" aria-pressed={stacked} onClick={() => setStacked(!stacked)}>Stack layers</button>
          <button type="button" aria-pressed={overlay} onClick={() => setOverlay(!overlay)}>Segmentation overlay</button>
        </div>
        <p>Illustration of the input scan, mask, and combined output.</p>
      </div>}
    </figure>
  )
}
