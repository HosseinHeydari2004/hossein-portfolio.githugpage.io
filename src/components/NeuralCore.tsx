import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import type { CoreInput } from './three/NeuralScene'

const NeuralScene = lazy(() => import('./three/NeuralScene'))
const graphicsQuery = '(min-width: 720px) and (prefers-reduced-motion: no-preference)'

class GraphicsBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFail() }
  render() { return this.state.failed ? null : this.props.children }
}

export default function NeuralCore({ onScrollProgress }: { onScrollProgress: (progress: number) => void }) {
  const host = useRef<HTMLDivElement>(null)
  const input = useRef<CoreInput>({ x: 8, y: 8, pulse: -Infinity, pulseX: 0, pulseY: 0, scroll: 0 })
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [scheduled, setScheduled] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const readyScene = useCallback(() => setReady(true), [])

  useEffect(() => {
    const media = matchMedia(graphicsQuery)
    let supported: boolean | undefined
    const sync = () => {
      if (media.matches && supported === undefined) {
        try {
          const context = document.createElement('canvas').getContext('webgl2')
          supported = Boolean(context)
          context?.getExtension('WEBGL_lose_context')?.loseContext()
        } catch { supported = false }
      }
      setEnabled(media.matches && Boolean(supported))
      if (!media.matches) setReady(false)
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled || failed || !host.current) return
    const hostElement = host.current
    const sceneInput = input.current
    let inView = false
    let frame = 0
    const updateScroll = () => {
      frame = 0
      const { top, height } = hostElement.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (Math.min(190, height * 0.38) - top) / (height * 0.77)))
      if (sceneInput.scroll === progress) return
      sceneInput.scroll = progress
      onScrollProgress(progress)
    }
    const queueScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateScroll)
    }
    const sync = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) setScheduled(true)
      queueScroll()
      sync()
    })
    observer.observe(hostElement)
    const loseContext = () => setFailed(true)
    hostElement.addEventListener('webglcontextlost', loseContext, true)
    window.addEventListener('scroll', queueScroll, { passive: true })
    window.addEventListener('resize', queueScroll)
    queueScroll()
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      hostElement.removeEventListener('webglcontextlost', loseContext, true)
      window.removeEventListener('scroll', queueScroll)
      window.removeEventListener('resize', queueScroll)
      cancelAnimationFrame(frame)
      sceneInput.scroll = 0
      onScrollProgress(0)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [enabled, failed, onScrollProgress])

  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const box = event.currentTarget.getBoundingClientRect()
    input.current.x = (event.clientX - box.left) / box.width * 2 - 1
    input.current.y = 1 - (event.clientY - box.top) / box.height * 2
  }

  return (
    <figure className="core-frame">
      <figcaption className="core-caption"><span><i /> Neural core</span><span>{enabled && ready && !failed ? 'LIVE WEBGL' : 'CORE VISUALIZATION'}</span></figcaption>
      <div className="core-viewport" ref={host} onPointerMove={trackPointer} onPointerLeave={() => {
        input.current.x = 8
        input.current.y = 8
      }}>
        <div className="core-static" aria-hidden="true" />
        <div className={enabled && ready && !failed ? 'core-live core-active' : 'core-live'} aria-hidden="true">
          {enabled && scheduled && !failed && <GraphicsBoundary onFail={() => setFailed(true)}>
            <Suspense fallback={null}><NeuralScene input={input} paused={!visible} onReady={readyScene} /></Suspense>
          </GraphicsBoundary>}
        </div>
        <span className="core-reticle" aria-hidden="true" />
        {enabled && ready && !failed && <button className="core-pulse" type="button" onClick={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect()
          const x = (event.clientX - bounds.left) / bounds.width * 2 - 1
          const y = 1 - (event.clientY - bounds.top) / bounds.height * 2
          const fromCore = event.detail > 0 && Math.hypot(x, y) < 0.94
          input.current.pulseX = fromCore ? x : 0
          input.current.pulseY = fromCore ? y : 0
          input.current.pulse = performance.now()
        }}><span>⌁ Pulse core</span></button>}
      </div>
    </figure>
  )
}
