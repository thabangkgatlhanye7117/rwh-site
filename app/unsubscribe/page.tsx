import type { Metadata } from 'next'
import { supabaseAdmin } from '@/lib/supabase'
import { SITE } from '@/lib/content'

export const metadata: Metadata = { title: 'Unsubscribe', robots: { index: false } }
export const dynamic = 'force-dynamic'

// Shows a confirm button (so email scanners that pre-fetch links do not unsubscribe people by accident).
export default async function Unsubscribe({ searchParams }: { searchParams: Promise<{ token?: string; done?: string }> }) {
  const { token, done } = await searchParams
  let name: string | null = null
  if (token && !done) {
    const db = supabaseAdmin()
    if (db) {
      const { data } = await db.from('members').select('first_name').eq('unsubscribe_token', token).maybeSingle()
      name = data?.first_name ?? null
    }
  }
  return (
    <section className="on-light grain px-5 pb-20 pt-14">
      <span className="pill">Email preferences</span>
      {done ? (
        <>
          <h1 className="h-display mt-4 text-[11vw] sm:text-6xl">You’re unsubscribed.</h1>
          <p className="mt-5 max-w-md text-[16px]">You won’t get any more RWH emails. You’re always welcome on the road. To have your details deleted completely, email <a className="underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.</p>
        </>
      ) : token ? (
        <>
          <h1 className="h-display mt-4 text-[11vw] sm:text-6xl">Unsubscribe{name ? `, ${name}` : ''}?</h1>
          <p className="mt-5 max-w-md text-[16px]">Confirm below and we’ll stop emailing you about marathons and club news.</p>
          <form action="/api/unsubscribe" method="POST" className="mt-6">
            <input type="hidden" name="token" value={token} />
            <button className="mono bg-ink px-6 py-4 text-[13px] text-white" type="submit">Confirm unsubscribe</button>
          </form>
        </>
      ) : (
        <h1 className="h-display mt-4 text-[11vw] sm:text-6xl">Link not valid.</h1>
      )}
    </section>
  )
}
