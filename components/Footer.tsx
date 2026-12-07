import Link from 'next/link'
import Logo from './Logo'
import { SITE } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="on-light grain border-t border-ink/10 px-5 pb-10 pt-10">
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-b border-ink/15 pb-8">
        {[
          ['/', 'Home'], ['/runs', 'Runs & Races'], ['/#crew', 'The Crew'], ['/#caps', 'Caps'],
          ['/about', 'About'], ['/#join', 'Join'], ['/privacy', 'Privacy'],
        ].map(([href, label]) => (
          <Link key={label} href={href} className="mono text-[12px]">{label}</Link>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <span className="pill">Follow us</span>
        <div className="mono flex gap-5 text-[13px]">
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
        </div>
      </div>

      <p className="mono mt-6 text-[11px] text-mute">Meadowlands, Soweto · Wednesdays & Saturdays · <a className="underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> <a className="underline" href="https://bullasoft-studio.vercel.app">Powered by Bullasoft</a></p>

      {/* very large wordmark */}
      <div className="mt-10 flex items-end justify-center gap-3 text-ink" aria-hidden="true">
        <Logo className="h-[64px] w-[74px]" color="#0a0a0a" label={false} />
        <span className="h-display text-[18vw] font-bold leading-[0.85] tracking-tight sm:text-[110px]">RWH</span>
      </div>
      <p className="mono mt-6 text-center text-[10px] text-mute">© {new Date().getFullYear()} {SITE.fullName}</p>
    </footer>
  )
}
