'use client'
import { useEffect, useRef } from 'react'
import { ROUTE_NORTH, ROUTE_SOUTH, ROUTE_START, ROUTE_VIEWBOX, ROUTE_LABELS } from '@/lib/route'

// The group's real Meadowlands route as a lime line on black (no map tiles).
// It draws itself when scrolled into view, then a dot circles the north loop.
export default function RouteMap({ showStart = true }: { showStart?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null)
  const n = useRef<SVGPathElement>(null)
  const s = useRef<SVGPathElement>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    for (const p of [n.current, s.current]) {
      if (p) p.style.setProperty('--len', String(Math.ceil(p.getTotalLength())))
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { el.classList.add('route-on'); io.disconnect() } }),
      { threshold: 0.35 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const { width, height } = ROUTE_VIEWBOX
  return (
    <div ref={wrap} className="mx-auto w-full max-w-md">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Map of the RWH running route through Meadowlands, Soweto">
        {/* faint ghost of the full route so the page never looks empty before the draw */}
        <path d={ROUTE_NORTH} className="route-line" style={{ opacity: 0.12 }} strokeWidth="5" />
        <path d={ROUTE_SOUTH} className="route-line" style={{ opacity: 0.12 }} strokeWidth="5" />
        <path ref={n} d={ROUTE_NORTH} className="route-line route-draw" strokeWidth="6" />
        <path ref={s} d={ROUTE_SOUTH} className="route-line route-draw second" strokeWidth="6" />

        {ROUTE_LABELS.map((l) => (
          <text key={l.text} x={l.x} y={l.y} textAnchor={l.anchor ?? 'start'} fill="#ffffff" fillOpacity="0.55" fontSize="13" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">{l.text}</text>
        ))}

        {showStart && (
          <g>
            <circle cx={ROUTE_START.x} cy={ROUTE_START.y} r="7" fill="var(--lime)" />
            <circle cx={ROUTE_START.x} cy={ROUTE_START.y} r="7" fill="none" stroke="var(--lime)" strokeWidth="2" className="pulse" />
            <text x={ROUTE_START.x - 6} y={ROUTE_START.y - 26} textAnchor="end" fill="var(--lime)" fontSize="13" letterSpacing="2" fontFamily="'JetBrains Mono', monospace" fontWeight="700">START</text>
          </g>
        )}

        {/* a dot that laps the north loop after the line has drawn */}
        <circle r="6" fill="#fff" className="route-dot">
          <animateMotion dur="16s" begin="4.4s" repeatCount="indefinite" path={ROUTE_NORTH} />
        </circle>
      </svg>
    </div>
  )
}
