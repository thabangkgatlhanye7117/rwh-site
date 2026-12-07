import { SITE } from '@/lib/content'

// Full-width neon lime button on a black strip, pinned to the bottom (Club Athletic pattern).
export default function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 bg-black px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">
      <a
        href={SITE.whatsappInvite}
        target="_blank"
        rel="noopener noreferrer"
        className="mono block w-full bg-lime py-4 text-center text-[14px] font-semibold tracking-[0.1em] text-ink"
      >
        Join the run
      </a>
    </div>
  )
}
