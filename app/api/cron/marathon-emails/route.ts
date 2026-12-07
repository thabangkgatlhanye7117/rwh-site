import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { marathonEmail, sendEmail } from '@/lib/email'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Runs daily (see vercel.json). Emails opted-in members 21 days and 7 days before each marathon.
// email_log has a unique (marathon_id, member_id, kind) constraint so nobody is emailed twice.
const KINDS = [
  { kind: '21d', days: 21, when: 'in 3 weeks' },
  { kind: '7d', days: 7, when: 'next week' },
] as const

const sastDate = (offsetDays: number) => {
  const d = new Date(Date.now() + 2 * 3600 * 1000 + offsetDays * 864e5)
  return d.toISOString().slice(0, 10)
}

export async function GET(req: Request) {
  // Vercel Cron sends "Authorization: Bearer <CRON_SECRET>"
  if (!process.env.CRON_SECRET || req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })

  const sent: Record<string, number> = {}
  for (const { kind, days, when } of KINDS) {
    const { data: races } = await db.from('marathons').select('*').eq('race_date', sastDate(days))
    for (const race of races ?? []) {
      const { data: members } = await db
        .from('members').select('id,first_name,email,unsubscribe_token')
        .eq('marketing_consent', true).is('unsubscribed_at', null)
      const { data: already } = await db.from('email_log').select('member_id').eq('marathon_id', race.id).eq('kind', kind)
      const done = new Set((already ?? []).map((r: any) => r.member_id))
      const dateStr = new Date(race.race_date + 'T00:00:00').toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

      for (const m of (members ?? []).filter((m: any) => !done.has(m.id))) {
        try {
          // log first (unique constraint) so a retry can never double-send
          const { error: logErr } = await db.from('email_log').insert({ marathon_id: race.id, member_id: m.id, kind })
          if (logErr) continue
          await sendEmail(m.email, `${race.name} is ${when}`, marathonEmail({ name: race.name, date: dateStr, location: race.location, url: race.info_url, when, token: m.unsubscribe_token }), m.unsubscribe_token)
          sent[kind] = (sent[kind] ?? 0) + 1
        } catch (e) {
          console.error('[cron] send failed', m.id, (e as Error).message)
          await db.from('email_log').delete().eq('marathon_id', race.id).eq('member_id', m.id).eq('kind', kind) // allow retry tomorrow
        }
      }
    }
  }
  return NextResponse.json({ ok: true, sent })
}
