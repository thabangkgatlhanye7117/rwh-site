import 'server-only'
import { Resend } from 'resend'
import { SITE } from './content'

// Plain, on-brand (black / white / lime) HTML emails. Every email carries a
// one-click unsubscribe link (POPIA) plus the List-Unsubscribe header.

const FROM = process.env.EMAIL_FROM || 'RWH <onboarding@resend.dev>' // set EMAIL_FROM to your verified sender
export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
export const unsubUrl = (token: string) => `${siteUrl()}/unsubscribe?token=${encodeURIComponent(token)}`

let client: Resend | null = null
export function resend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null
  return (client ??= new Resend(process.env.RESEND_API_KEY))
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))

function shell(inner: string, token: string) {
  return `<!doctype html><html><body style="margin:0;background:#f2f2f0;font-family:Arial,Helvetica,sans-serif;color:#0a0a0a">
  <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
  <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff">
    <tr><td style="background:#0a0a0a;padding:18px 24px;color:#ffffff;font-weight:700;letter-spacing:2px">RWH</td></tr>
    <tr><td style="padding:28px 24px">${inner}</td></tr>
    <tr><td style="padding:18px 24px;background:#0a0a0a;color:#bdbdb8;font-size:12px;line-height:1.6">
      ${esc(SITE.fullName)} · ${esc(SITE.area)}<br/>
      You are receiving this because you opted in at ${esc(siteUrl())}.<br/>
      <a href="${unsubUrl(token)}" style="color:#8cff85">Unsubscribe</a> · <a href="mailto:${esc(SITE.contactEmail)}" style="color:#8cff85">Contact us</a>
    </td></tr>
  </table></td></tr></table></body></html>`
}

const button = (href: string, label: string) =>
  `<a href="${esc(href)}" style="display:inline-block;background:#8cff85;color:#0a0a0a;text-decoration:none;font-weight:700;letter-spacing:1px;padding:14px 22px">${esc(label)}</a>`

export function marathonEmail(opts: { name: string; date: string; location: string | null; url: string | null; when: string; token: string }) {
  const inner = `
    <p style="font-size:11px;letter-spacing:2px;margin:0 0 8px;color:#6b6b66">MARATHON ${esc(opts.when.toUpperCase())}</p>
    <h1 style="font-size:30px;line-height:1.1;margin:0 0 12px;font-weight:300;text-transform:uppercase">${esc(opts.name)}</h1>
    <p style="margin:0 0 4px;font-size:16px"><strong>${esc(opts.date)}</strong></p>
    ${opts.location ? `<p style="margin:0 0 20px;font-size:15px;color:#444">${esc(opts.location)}</p>` : ''}
    <p style="margin:0 0 24px;font-size:15px;line-height:1.5">Lace up, homies. Tell a leader if you are in so we can run it together.</p>
    ${opts.url ? button(opts.url, 'RACE INFO') : button(siteUrl() + '/runs', 'SEE THE CALENDAR')}`
  return shell(inner, opts.token)
}

export function welcomeEmail(opts: { name: string; token: string }) {
  const inner = `
    <h1 style="font-size:30px;line-height:1.1;margin:0 0 12px;font-weight:300;text-transform:uppercase">Welcome, ${esc(opts.name)}.</h1>
    <p style="margin:0 0 24px;font-size:15px;line-height:1.5">You are on the RWH list. We run every Wednesday and Saturday in Meadowlands. We will email you about upcoming marathons and club news.</p>
    ${button(SITE.whatsappInvite, 'JOIN THE RUN')}`
  return shell(inner, opts.token)
}

export async function sendEmail(to: string, subject: string, html: string, token: string) {
  const r = resend()
  if (!r) { console.warn('[email] RESEND_API_KEY not set; skipping send to', to); return { skipped: true as const } }
  const { error } = await r.emails.send({
    from: FROM, to, subject, html,
    headers: {
      'List-Unsubscribe': `<${unsubUrl(token)}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  })
  if (error) throw new Error(error.message)
  return { skipped: false as const }
}
