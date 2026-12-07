'use client'
import { useEffect, useState } from 'react'
import Logo from './Logo'

// Original generic side-view runner silhouette, drawn as chunky rounded strokes.
// Four pose frames are swapped with steps() to make a looping run cycle while the
// whole figure crosses the screen. Self-contained so the artwork can be swapped.
const POSES = [
  // 1: front leg reaching, back leg trailing, arms opposite
  { legs: 'M60 70 L80 92 L96 116 M60 70 L46 92 L28 100', arms: 'M66 40 L52 54 L40 64 M66 40 L82 52 L96 44' },
  // 2: passing, one leg under body, other tucked up behind
  { legs: 'M60 70 L62 98 L60 128 M60 70 L50 90 L34 84', arms: 'M66 40 L58 56 L62 70 M66 40 L76 54 L68 66' },
  // 3: opposite contact
  { legs: 'M60 70 L46 92 L28 100 M60 70 L80 92 L96 116', arms: 'M66 40 L82 52 L96 44 M66 40 L52 54 L40 64' },
  // 4: opposite passing
  { legs: 'M60 70 L50 90 L34 84 M60 70 L62 98 L60 128', arms: 'M66 40 L76 54 L68 66 M66 40 L58 56 L62 70' },
]

export default function RunnerLoader() {
  const [gone, setGone] = useState(false)

  useEffect(() => {
    try { sessionStorage.setItem('rwh-seen', '1') } catch {}
    const t = setTimeout(() => setGone(true), 2900)
    return () => clearTimeout(t)
  }, [])

  if (gone) return null
  return (
    <div className="loader fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-ink" style={{ animation: 'wipe .6s cubic-bezier(.7,0,.3,1) 2.05s forwards' }} aria-hidden="true">
      <Logo color="#ffffff" label={false} className="absolute left-1/2 top-[38%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" />
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2">
        {/* ground line */}
        <div className="absolute left-0 right-0 top-[135px] h-px bg-white/20" />
        {/* runner + trail cross the screen together */}
        <div className="relative" style={{ animation: 'cross 2s linear forwards', width: 140, height: 150 }}>
          <div className="absolute right-[88px] top-[132px] h-[3px] w-[40vw]" style={{ background: 'linear-gradient(to left, var(--lime), transparent)' }} />
          <svg viewBox="0 0 120 140" width="140" height="150" style={{ animation: 'bob .24s ease-in-out infinite' }}>
            <circle cx="72" cy="24" r="10" fill="var(--lime)" />
            <path d="M68 36 L60 70" stroke="var(--lime)" strokeWidth="13" strokeLinecap="round" fill="none" />
            {POSES.map((p, i) => (
              <g key={i} fill="none" stroke="var(--lime)" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0, animation: 'pose .48s steps(1) infinite', animationDelay: `${i * 0.12}s` }}>
                <path d={p.legs} strokeWidth="11" />
                <path d={p.arms} strokeWidth="8" />
              </g>
            ))}
          </svg>
        </div>
      </div>
      <p className="mono absolute bottom-10 text-[11px] tracking-[0.3em] text-white/50">Running with the homies</p>
      <style>{`@keyframes pose{0%{opacity:1}25%{opacity:0}100%{opacity:0}}`}</style>
    </div>
  )
}
