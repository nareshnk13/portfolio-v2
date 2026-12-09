import { useEffect, useRef } from 'react'

/**
 * Sets a CSS custom property (`--parallax-y`) on the referenced container
 * based on window scroll position, clamped to a subtle range.
 * Automatically disables motion when `prefers-reduced-motion: reduce` is enabled.
 */
export function useSubtleParallax<T extends HTMLElement>() {
  const containerRef = useRef<T | null>(null)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) {
      element.style.setProperty('--parallax-y', '0px')
      return
    }

    let frameId = 0

    const updateOffset = () => {
      frameId = 0
      const clampedScroll = Math.min(Math.max(window.scrollY, 0), 420)
      element.style.setProperty('--parallax-y', `${clampedScroll}px`)
    }

    const handleScroll = () => {
      if (frameId !== 0) return
      frameId = window.requestAnimationFrame(updateOffset)
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        element.style.setProperty('--parallax-y', '0px')
      } else {
        updateOffset()
      }
    }

    updateOffset()
    window.addEventListener('scroll', handleScroll, { passive: true })
    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      motionQuery.removeEventListener('change', handleMotionChange)
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return containerRef
}
