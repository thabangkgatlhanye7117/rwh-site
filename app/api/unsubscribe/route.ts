import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export const runtime = 'nodejs'

// Handles both the confirm-button form POST and the one-click List-Unsubscribe POST from mail apps.
export async function POST(req: Request) {
  let token = ''
  const type = req.headers.get('content-type') || ''
  if (type.includes('form')) token = String((await req.formData()).get('token') ?? '')
  else { try { token = String((await req.json()).token ?? '') } catch {} }
  if (!token) { const u = new URL(req.url); token = u.searchParams.get('token') ?? '' }

  const db = supabaseAdmin()
  if (db && token) {
    await db.from('members').update({ unsubscribed_at: new Date().toISOString(), marketing_consent: false }).eq('unsubscribe_token', token)
  }
  const wantsHtml = type.includes('form')
  return wantsHtml
    ? NextResponse.redirect(new URL('/unsubscribe?done=1', req.url), 303)
    : NextResponse.json({ ok: true })
}
