'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function SignupForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')
  const [count, setCount] = useState(0)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending'); setMsg('')
    try {
      const res = await fetch('/api/signup', { method: 'POST', body: new FormData(e.currentTarget) })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(j.error || 'Something went wrong. Please try again.')
      setState('done')
    } catch (err: any) {
      setState('error'); setMsg(err.message)
    }
  }

  if (state === 'done') {
    return (
      <div className="on-light border border-ink bg-white p-6" role="status">
        <span className="pill">You’re in</span>
        <h3 className="h-display mt-4 text-3xl">Welcome to the homies.</h3>
        <p className="mt-3 text-[15px]">A leader will approve your profile soon. Tap “Join the run” and we’ll see you on the road.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="on-light border border-ink bg-white p-5" noValidate={false}>
      <span className="pill">Join the club</span>
      <h3 className="h-display mt-4 text-4xl">Stay in the loop</h3>
      <p className="mt-3 text-[15px]">Add yourself to the member list. First name and email are all we need.</p>

      {/* honeypot: real people never see or fill this */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }}>
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="mono mt-6 block text-[11px] text-mute" htmlFor="first_name">First name *</label>
      <input id="first_name" name="first_name" required maxLength={40} autoComplete="given-name" className="field" />

      <label className="mono mt-5 block text-[11px] text-mute" htmlFor="email">Email *</label>
      <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" className="field" />

      <label className="mono mt-5 block text-[11px] text-mute" htmlFor="why_i_run">Why I run (optional)</label>
      <input id="why_i_run" name="why_i_run" maxLength={140} onChange={(e) => setCount(e.target.value.length)} placeholder="One line. Could be quote of the week." className="field" />
      <p className="mono mt-1 text-right text-[10px] text-mute">{count}/140</p>

      <label className="mono mt-4 block text-[11px] text-mute" htmlFor="photo">Photo (optional, max 3MB)</label>
      <input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" className="mt-2 block w-full text-sm file:mr-3 file:border file:border-ink file:bg-white file:px-3 file:py-2 file:text-xs" />

      <fieldset className="mt-6 grid gap-3">
        <legend className="sr-only">Consent</legend>
        <label className="flex items-start gap-3 text-[14px]">
          <input type="checkbox" name="marketing_consent" className="mt-1 h-5 w-5 shrink-0 accent-black" />
          <span>Email me about upcoming marathons and club news.</span>
        </label>
        <label className="flex items-start gap-3 text-[14px]">
          <input type="checkbox" name="display_consent" className="mt-1 h-5 w-5 shrink-0 accent-black" />
          <span>Show my first name, photo and quote on the RWH website.</span>
        </label>
        <label className="flex items-start gap-3 text-[14px]">
          <input type="checkbox" name="age_ok" required className="mt-1 h-5 w-5 shrink-0 accent-black" />
          <span>I’m 18 or older, or I have a parent or guardian’s permission. *</span>
        </label>
      </fieldset>

      <p className="mt-4 text-[12px] text-mute">
        We only use your details as described in the <Link href="/privacy" className="underline">privacy notice</Link>. You can unsubscribe or ask us to delete your details at any time.
      </p>

      <button type="submit" disabled={state === 'sending'} className="mono mt-5 w-full bg-ink py-4 text-[13px] text-white disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : 'Join the list'}
      </button>
      {state === 'error' && <p className="mt-3 text-[14px] font-medium" role="alert">{msg}</p>}
    </form>
  )
}
