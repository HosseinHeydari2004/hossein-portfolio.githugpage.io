import { useEffect, useRef } from 'react'

export default function PointerEffects() {
  const halo = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let magnet: HTMLElement | null = null
    function resetMagnet() {
      magnet?.style.removeProperty('--magnet-x')
      magnet?.style.removeProperty('--magnet-y')
      magnet = null
    }
    function clear() {
      resetMagnet()
      halo.current?.style.removeProperty('--pointer-x')
      halo.current?.style.removeProperty('--pointer-y')
    }
    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== 'mouse') return
      halo.current?.style.setProperty('--pointer-x', `${event.clientX}px`)
      halo.current?.style.setProperty('--pointer-y', `${event.clientY}px`)
      const next = event.target instanceof Element ? event.target.closest<HTMLElement>('.magnetic') : null
      if (next !== magnet) resetMagnet()
      if (!next) return
      magnet = next
      const box = next.getBoundingClientRect()
      next.style.setProperty('--magnet-x', `${(event.clientX - box.left - box.width / 2) * 0.06}px`)
      next.style.setProperty('--magnet-y', `${(event.clientY - box.top - box.height / 2) * 0.12}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', clear)
    media.addEventListener('change', clear)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', clear)
      media.removeEventListener('change', clear)
      clear()
    }
  }, [])

  return <div ref={halo} className="cursor-halo" aria-hidden="true" />
}
