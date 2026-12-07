'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Logo from './Logo'
import { nav, SITE } from '@/lib/content'

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className="on-light sticky top-0 z-40 flex h-14 items-center justify-between bg-white px-4">
        <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="-ml-2 grid h-10 w-10 place-items-center">
          <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true"><path d="M0 1h22M0 8h22M0 15h22" stroke="#0a0a0a" strokeWidth="2" /></svg>
        </button>
        <Link href="/" aria-label="RWH home" className="flex items-center gap-2 text-ink">
          <Logo className="h-9 w-10" color="#0a0a0a" />
        </Link>
      </header>

      {open && (
        <div className="on-light fixed inset-0 z-50 overflow-y-auto bg-white px-5 pb-28 pt-4" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between">
            <span className="mono text-sm">Explore</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 grid h-10 w-10 place-items-center text-2xl leading-none">×</button>
          </div>
          <nav className="mt-6">
            {nav.map((n) => (
              <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="mono flex items-center justify-between border-b border-ink/40 py-3 text-[15px]">
                {n.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
          <p className="mono mt-10 text-sm">More</p>
          <div className="mono mt-4 grid gap-3 text-[13px]">
            <Link href="/privacy" onClick={() => setOpen(false)}>Privacy notice</Link>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>
      )}
    </>
  )
}
