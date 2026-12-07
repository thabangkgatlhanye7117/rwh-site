import { NextResponse } from 'next/server'
import { randomBytes, randomUUID } from 'crypto'
import { supabaseAdmin } from '@/lib/supabase'
import { sendEmail, welcomeEmail } from '@/lib/email'

export const runtime = 'nodejs'

// Best-effort in-memory rate limit (per server instance). For stronger protection
// add Vercel Firewall / Upstash rate limiting (see README).
const hits = new Map<string, number[]>()
function limited(ip: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now()
  const list = (hits.get(ip) ?? []).filter((t) => now - t < windowMs)
  list.push(now); hits.set(ip, list)
  return list.length > max
}

const MAX_PHOTO = 3 * 1024 * 1024
const TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()
  if (limited(ip)) return NextResponse.json({ error: 'Too many attempts. Please try again in a few minutes.' }, { status: 429 })

  let form: FormData
  try { form = await req.formData() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }

  // honeypot: bots fill this in. Pretend success and do nothing.
  if ((form.get('website') as string)?.trim()) return NextResponse.json({ ok: true })

  const first_name = String(form.get('first_name') ?? '').trim().slice(0, 40)
  const email = String(form.get('email') ?? '').trim().toLowerCase().slice(0, 120)
  const why = String(form.get('why_i_run') ?? '').trim().slice(0, 140) || null
  const marketing = form.get('marketing_consent') === 'on'
  const display = form.get('display_consent') === 'on'
  const ageOk = form.get('age_ok') === 'on'
  const photo = form.get('photo')

  if (!first_name) return NextResponse.json({ error: 'Please enter your first name.' }, { status: 400 })
  if (!emailRe.test(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  if (!ageOk) return NextResponse.json({ error: 'Please confirm you are 18 or older, or have a parent or guardian’s permission.' }, { status: 400 })

  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ error: 'Sign-ups are not live yet. Please message a leader on WhatsApp.' }, { status: 503 })

  // photo (optional): validate type and size, store under an unguessable name
  let photo_url: string | null = null
  if (photo instanceof File && photo.size > 0) {
    const ext = TYPES[photo.type]
    if (!ext) return NextResponse.json({ error: 'Photo must be a JPEG, PNG or WebP image.' }, { status: 400 })
    if (photo.size > MAX_PHOTO) return NextResponse.json({ error: 'Photo is too big. Max 3MB.' }, { status: 400 })
    const path = `${randomUUID()}.${ext}`
    const { error: upErr } = await db.storage.from('member-photos').upload(path, Buffer.from(await photo.arrayBuffer()), { contentType: photo.type, upsert: false })
    if (upErr) { console.error('[signup] photo upload', upErr.message); return NextResponse.json({ error: 'Could not upload your photo. Try a smaller one, or skip it.' }, { status: 500 }) }
    photo_url = db.storage.from('member-photos').getPublicUrl(path).data.publicUrl
  }

  const now = new Date().toISOString()
  const unsubscribe_token = randomBytes(24).toString('hex')
  const { error } = await db.from('members').insert({
    first_name, email, photo_url, why_i_run: why,
    marketing_consent: marketing, marketing_consent_at: marketing ? now : null,
    display_consent: display, display_consent_at: display ? now : null,
    status: 'pending', unsubscribe_token,
  })
  if (error) {
    if (error.code === '23505') return NextResponse.json({ ok: true }) // already on the list: do not reveal it
    console.error('[signup] insert', error.message)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }

  if (marketing) {
    try { await sendEmail(email, 'Welcome to RWH', welcomeEmail({ name: first_name, token: unsubscribe_token }), unsubscribe_token) }
    catch (e) { console.error('[signup] welcome email failed', (e as Error).message) } // never fail the sign-up over an email
  }
  return NextResponse.json({ ok: true })
}
