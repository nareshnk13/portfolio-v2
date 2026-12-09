import { useEffect, useRef } from 'react'

const SVG_NS = 'http://www.w3.org/2000/svg'
const SPOKE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]
const INNER_RING_RADIUS = 19
const OUTER_RING_RADIUS = 36
const SPOKE_LENGTH = 46

function polarPoint(angleDeg: number, radius: number): [number, number] {
  const rad = (angleDeg * Math.PI) / 180
  return [
    Number((Math.cos(rad) * radius).toFixed(2)),
    Number((Math.sin(rad) * radius).toFixed(2)),
  ]
}

function buildRingPath(radius: number): string {
  const points = SPOKE_ANGLES.map((angle) => polarPoint(angle, radius))
  return (
    points
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt[0]} ${pt[1]}`)
      .join(' ') + ' Z'
  )
}

const INNER_RING_PATH = buildRingPath(INNER_RING_RADIUS)
const OUTER_RING_PATH = buildRingPath(OUTER_RING_RADIUS)

function createSpiderWebElement(clientX: number, clientY: number): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('viewBox', '-56 -56 112 112')
  svg.setAttribute('class', 'pointer-web')
  svg.setAttribute('aria-hidden', 'true')
  const rotation = Math.round(((clientX + clientY) % 45) - 22)
  svg.style.left = `${clientX}px`
  svg.style.top = `${clientY}px`
  svg.style.setProperty('--web-rotate', `${rotation}deg`)

  // Radial spokes expanding from the tap center
  for (const angle of SPOKE_ANGLES) {
    const [x, y] = polarPoint(angle, SPOKE_LENGTH)
    const spoke = document.createElementNS(SVG_NS, 'line')
    spoke.setAttribute('x1', '0')
    spoke.setAttribute('y1', '0')
    spoke.setAttribute('x2', String(x))
    spoke.setAttribute('y2', String(y))
    spoke.setAttribute('class', 'pointer-web__spoke')
    svg.appendChild(spoke)
  }

  // Concentric web silk rings connecting the spokes
  const innerRing = document.createElementNS(SVG_NS, 'path')
  innerRing.setAttribute('d', INNER_RING_PATH)
  innerRing.setAttribute('class', 'pointer-web__ring pointer-web__ring--inner')
  svg.appendChild(innerRing)

  const outerRing = document.createElementNS(SVG_NS, 'path')
  outerRing.setAttribute('d', OUTER_RING_PATH)
  outerRing.setAttribute('class', 'pointer-web__ring pointer-web__ring--outer')
  svg.appendChild(outerRing)

  // Center node + junction nodes
  const centerNode = document.createElementNS(SVG_NS, 'circle')
  centerNode.setAttribute('cx', '0')
  centerNode.setAttribute('cy', '0')
  centerNode.setAttribute('r', '2.8')
  centerNode.setAttribute('class', 'pointer-web__node pointer-web__node--center')
  svg.appendChild(centerNode)

  for (const angle of SPOKE_ANGLES) {
    const [ix, iy] = polarPoint(angle, INNER_RING_RADIUS)
    const innerNode = document.createElementNS(SVG_NS, 'circle')
    innerNode.setAttribute('cx', String(ix))
    innerNode.setAttribute('cy', String(iy))
    innerNode.setAttribute('r', '1.8')
    innerNode.setAttribute('class', 'pointer-web__node pointer-web__node--inner')
    svg.appendChild(innerNode)

    const [ox, oy] = polarPoint(angle, OUTER_RING_RADIUS)
    const outerNode = document.createElementNS(SVG_NS, 'circle')
    outerNode.setAttribute('cx', String(ox))
    outerNode.setAttribute('cy', String(oy))
    outerNode.setAttribute('r', '2.1')
    outerNode.setAttribute('class', 'pointer-web__node pointer-web__node--outer')
    svg.appendChild(outerNode)
  }

  return svg
}

/**
 * Provides restrained pointer interactions:
 * 1. A brief animated spider-web burst centered on each tap or click (`pointerdown`).
 * 2. A very subtle ambient follow on decorative background elements for fine pointers only
 *    (never on touchscreens, text, cards, buttons, or when prefers-reduced-motion is enabled).
 */
export function PointerEffects() {
  const webLayerRef = useRef<HTMLDivElement | null>(null)
  const ambientGlowRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')

    const root = document.documentElement
    let frameId = 0
    let targetX = 0
    let targetY = 0
    let glowXPct = 50
    let glowYPct = 30
    const activeTimeouts = new Set<number>()

    const resetPointerVars = () => {
      root.style.setProperty('--pointer-x', '0')
      root.style.setProperty('--pointer-y', '0')
      if (ambientGlowRef.current) {
        ambientGlowRef.current.style.opacity = '0'
      }
    }

    const spawnSpiderWeb = (clientX: number, clientY: number) => {
      const layer = webLayerRef.current
      if (!layer) return

      // Keep active DOM web nodes capped so rapid taps stay lightweight
      if (layer.childElementCount >= 6 && layer.firstElementChild) {
        layer.firstElementChild.remove()
      }

      const web = createSpiderWebElement(clientX, clientY)
      let timeoutId = 0

      const cleanup = () => {
        if (timeoutId !== 0) {
          window.clearTimeout(timeoutId)
          activeTimeouts.delete(timeoutId)
        }
        web.removeEventListener('animationend', handleAnimationEnd)
        web.remove()
      }

      const handleAnimationEnd = (event: AnimationEvent) => {
        if (event.target === web) {
          cleanup()
        }
      }

      web.addEventListener('animationend', handleAnimationEnd)
      layer.appendChild(web)
      timeoutId = window.setTimeout(cleanup, 850)
      activeTimeouts.add(timeoutId)
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (motionQuery.matches) return
      if (event.pointerType === 'mouse' && event.button !== 0) return
      if (event.clientX === 0 && event.clientY === 0) return
      spawnSpiderWeb(event.clientX, event.clientY)
    }

    const applyPointerFollow = () => {
      frameId = 0
      root.style.setProperty('--pointer-x', targetX.toFixed(3))
      root.style.setProperty('--pointer-y', targetY.toFixed(3))
      if (ambientGlowRef.current) {
        ambientGlowRef.current.style.setProperty('--glow-x', `${glowXPct.toFixed(1)}%`)
        ambientGlowRef.current.style.setProperty('--glow-y', `${glowYPct.toFixed(1)}%`)
        ambientGlowRef.current.style.opacity = '1'
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (motionQuery.matches || !finePointerQuery.matches) return
      if (event.pointerType === 'touch') return

      const width = window.innerWidth || 1
      const height = window.innerHeight || 1
      targetX = (event.clientX / width - 0.5) * 2
      targetY = (event.clientY / height - 0.5) * 2
      glowXPct = (event.clientX / width) * 100
      glowYPct = (event.clientY / height) * 100

      if (frameId === 0) {
        frameId = window.requestAnimationFrame(applyPointerFollow)
      }
    }

    const handlePointerLeave = () => {
      if (ambientGlowRef.current) {
        ambientGlowRef.current.style.opacity = '0'
      }
      root.style.setProperty('--pointer-x', '0')
      root.style.setProperty('--pointer-y', '0')
    }

    const handlePreferenceChange = () => {
      if (motionQuery.matches || !finePointerQuery.matches) {
        resetPointerVars()
      }
    }

    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    motionQuery.addEventListener('change', handlePreferenceChange)
    finePointerQuery.addEventListener('change', handlePreferenceChange)

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
      motionQuery.removeEventListener('change', handlePreferenceChange)
      finePointerQuery.removeEventListener('change', handlePreferenceChange)
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
      }
      activeTimeouts.forEach((id) => window.clearTimeout(id))
      activeTimeouts.clear()
      resetPointerVars()
    }
  }, [])

  return (
    <>
      <div
        ref={ambientGlowRef}
        className="pointer-ambient-glow"
        aria-hidden="true"
      />
      <div
        ref={webLayerRef}
        className="pointer-web-layer"
        aria-hidden="true"
      />
    </>
  )
}
