import { useEffect } from 'react'

const HOLD_MS = 5000
const USER_INPUT = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const

// Opening the page at #id lands in the wrong place when content above it
// (the reviews) loads late and pushes it down. Keep the section in view while
// the page settles, and let go the moment the visitor scrolls or taps.
export function useHoldAnchor(id: string): void {
  useEffect(() => {
    const target = document.getElementById(id)
    if (!target || window.location.hash !== `#${id}`) return

    const align = () => target.scrollIntoView({ behavior: 'instant', block: 'start' })
    const observer = new ResizeObserver(align)
    const release = () => {
      observer.disconnect()
      clearTimeout(timer)
      USER_INPUT.forEach(name => window.removeEventListener(name, release))
    }
    const timer = setTimeout(release, HOLD_MS)

    observer.observe(document.body)
    USER_INPUT.forEach(name => window.addEventListener(name, release, { passive: true }))
    return release
  }, [id])
}
