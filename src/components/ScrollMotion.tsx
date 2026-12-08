import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const targets = 'main :is(h1, h2, h3, h4, h5, h6, [data-motion], .section-heading)'

export default function ScrollMotion() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const main = document.querySelector('main')!
    const observed = new Set<Element>()

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('motion-entered')
        observer.unobserve(entry.target)
        observed.delete(entry.target)
      }
    }, { rootMargin: '-68px 0px -2% 0px', threshold: 0.02 })

    function observeContent() {
      if (media.matches) return
      for (const element of observed) {
        if (main.contains(element)) continue
        observer.unobserve(element)
        observed.delete(element)
      }
      main.querySelectorAll(targets).forEach((element) => {
        if (element.classList.contains('motion-entered') || observed.has(element)) return
        observed.add(element)
        observer.observe(element)
      })
    }

    function syncPreference() {
      if (media.matches) {
        observer.disconnect()
        observed.clear()
        main.querySelectorAll('.motion-entered').forEach((element) => element.classList.remove('motion-entered'))
      } else {
        observeContent()
      }
    }

    const mutations = new MutationObserver(observeContent)
    mutations.observe(main, { childList: true, subtree: true })
    media.addEventListener('change', syncPreference)
    syncPreference()
    return () => {
      observer.disconnect()
      mutations.disconnect()
      media.removeEventListener('change', syncPreference)
    }
  }, [pathname])

  return null
}
