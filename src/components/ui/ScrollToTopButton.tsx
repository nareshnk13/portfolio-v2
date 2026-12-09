import { useEffect, useRef, useState } from 'react'
import { ArrowUpIcon } from './SocialIcons'

const RING_RADIUS = 20
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS
const REVEAL_SCROLL_THRESHOLD = 220

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const progressCircleRef = useRef<SVGCircleElement | null>(null)

  useEffect(() => {
    let frameId = 0

    const updateProgress = () => {
      frameId = 0
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      const progress =
        maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0

      if (progressCircleRef.current) {
        const dashOffset = RING_CIRCUMFERENCE * (1 - progress)
        progressCircleRef.current.style.strokeDashoffset = `${dashOffset}`
      }

      // Lift the button cleanly above the footer whenever the footer enters the viewport
      const footer = document.querySelector('footer')
      let footerLift = 0
      if (footer) {
        const footerRect = footer.getBoundingClientRect()
        if (footerRect.top < window.innerHeight) {
          footerLift = Math.max(0, window.innerHeight - footerRect.top)
        }
      }

      if (buttonRef.current) {
        buttonRef.current.style.setProperty(
          '--footer-lift',
          `${Math.round(footerLift)}px`,
        )
      }

      const shouldShow = scrollTop > REVEAL_SCROLL_THRESHOLD
      setIsVisible((prev) => (prev === shouldShow ? prev : shouldShow))
    }

    const scheduleUpdate = () => {
      if (frameId !== 0) return
      frameId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleScrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`scroll-top-btn ${isVisible ? 'scroll-top-btn--visible' : ''}`}
    >
      <svg
        viewBox="0 0 48 48"
        className="scroll-top-btn__ring"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r={RING_RADIUS}
          className="scroll-top-btn__track"
        />
        <circle
          ref={progressCircleRef}
          cx="24"
          cy="24"
          r={RING_RADIUS}
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE}
          className="scroll-top-btn__progress"
        />
      </svg>

      <span className="scroll-top-btn__inner">
        <ArrowUpIcon className="h-5 w-5" />
      </span>
    </button>
  )
}
