import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delayMs?: number
  className?: string
  as?: 'div' | 'li' | 'section'
}

/**
 * Progressive-enhancement scroll reveal wrapper using IntersectionObserver.
 * Content starts visible in CSS and only animates when JS + IntersectionObserver
 * are available and `prefers-reduced-motion: reduce` is not enabled.
 */
export function Reveal({
  children,
  delayMs = 0,
  className = '',
  as = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | HTMLLIElement | HTMLElement | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      element.removeAttribute('data-reveal')
      return
    }

    let observer: IntersectionObserver | null = null
    let frameId = 0

    const showImmediately = () => {
      element.dataset.reveal = 'visible'
      observer?.disconnect()
    }

    try {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
              element.dataset.reveal = 'visible'
              observer?.unobserve(entry.target)
            }
          }
        },
        {
          threshold: 0.04,
          rootMargin: '0px 0px -20px 0px',
        },
      )

      element.dataset.reveal = 'pending'
      frameId = window.requestAnimationFrame(() => {
        observer?.observe(element)
      })
    } catch {
      showImmediately()
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        showImmediately()
      }
    }

    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange)
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
      }
      observer?.disconnect()
    }
  }, [])

  const style =
    delayMs > 0
      ? ({ '--reveal-delay': `${delayMs}ms` } as CSSProperties)
      : undefined

  if (as === 'li') {
    return (
      <li
        ref={(node) => {
          ref.current = node
        }}
        style={style}
        className={`reveal-item ${className}`.trim()}
      >
        {children}
      </li>
    )
  }

  if (as === 'section') {
    return (
      <section
        ref={(node) => {
          ref.current = node
        }}
        style={style}
        className={`reveal-item ${className}`.trim()}
      >
        {children}
      </section>
    )
  }

  return (
    <div
      ref={(node) => {
        ref.current = node
      }}
      style={style}
      className={`reveal-item ${className}`.trim()}
    >
      {children}
    </div>
  )
}
