# RWH · Running With the Homies

A free, social run club site for Meadowlands, Soweto. Next.js (App Router) + Tailwind + Supabase + Resend. No member logins.

**Palette:** black, white/off-white and neon lime only. Photos are shown black & white.

---

## 1. Run it locally

```bash
npm install
cp .env.example .env.local     # fill in the values (see below)
npm run dev                    # http://localhost:3000
```

The site works **without any keys**: it shows clearly-marked placeholder content, and the sign-up form tells people sign-ups are not live yet. Add Supabase when you are ready.

## 2. Supabase (database + photo storage)

1. Create a project at supabase.com.
2. **SQL Editor → New query →** paste all of `supabase/schema.sql` → Run. This creates the tables, locks them down with Row Level Security, and creates two storage buckets (`member-photos`, `marathon-photos`).
3. **Project Settings → API:** copy the *Project URL* into `SUPABASE_URL` and the **service_role** key into `SUPABASE_SERVICE_ROLE_KEY`.
   The service-role key bypasses RLS. It is only ever used on the server. Never put it in a `NEXT_PUBLIC_` variable and never commit it.

**Why emails can't leak:** every table has RLS on. `members` and `email_log` have *no* public policies, so the public (anon) key cannot read them at all. The website reads through server code and only ever returns `first_name`, `photo_url` and `why_i_run` for members who are `approved` **and** consented to display.

## 3. Resend (emails)

1. Create an account at resend.com, create an API key → `RESEND_API_KEY`.
2. Verify a sending domain, then set `EMAIL_FROM` (e.g. `RWH <runs@yourdomain.co.za>`). Until you verify one, Resend only lets you send test emails to yourself.
3. Set `NEXT_PUBLIC_SITE_URL` to your live URL so unsubscribe links point to the right place.

## 4. Deploy to Vercel

1. Push the project to GitHub, then import it in Vercel.
2. Add every variable from `.env.example` under **Settings → Environment Variables**. Set `CRON_SECRET` to a long random string.
3. `vercel.json` already schedules the email job daily at 06:00 UTC (08:00 in South Africa). Vercel sends `Authorization: Bearer <CRON_SECRET>` automatically.

### What the scheduled job does
Each day it looks for marathons happening in exactly **21 days** and **7 days**, and emails members who opted in and have not unsubscribed. `email_log` has a unique constraint so nobody is emailed twice. Every email has a one-click unsubscribe link.

Test it by hand (replace values):
```bash
curl -H "Authorization: Bearer YOUR_CRON_SECRET" https://yoursite.com/api/cron/marathon-emails
```

---

## 5. Leader's guide (no admin page needed)

Everything is managed in the **Supabase dashboard → Table Editor**.

| Task | How |
|---|---|
| **Add a run** | `runs` table → Insert row. `run_date` includes time and timezone, e.g. `2026-12-09 17:45:00+02`. The "Next run" card and Runs page update within a minute. |
| **Add a marathon** | `marathons` table → Insert row (`race_date` is a date). Members opted in get emails 21 and 7 days before. |
| **Add gallery photos** | Storage → `marathon-photos` → upload → copy the public URL. Then `marathon_photos` table → Insert row with `image_url`, `year`, `caption`, and pick the `marathon_id`. Lower `sort_order` shows first. |
| **Approve a member** | `members` table → change `status` from `pending` to `approved`. They appear in "Latest members" only if `display_consent` is also true. |
| **Hide / remove a member** | Set `status` to `hidden`, or delete the row (this removes their data). |
| **Set quote of the week** | `quote_of_week` table → Insert row: `member_id`, `quote` (max 140 chars), `week_start`, `is_active = true`. Set the previous week's row to `is_active = false`. The site shows the most recent active one. |
| **Handle a deletion request (POPIA)** | Delete the member's row, and delete their photo from Storage → `member-photos`. |

## 6. Replacing the placeholders

All placeholder text lives in **`lib/content.ts`**: WhatsApp invite link, cap price and cap-order number, social handles, contact email, leader names/lines, stat numbers.

- **Logo:** edit `components/Logo.tsx` (one component, used everywhere) and `app/icon.svg` (favicon).
- **Leader photos:** add images to `public/photos/` and set `photo` in `leaders` (then render them in `app/page.tsx`, "The Crew" section, in place of the grey box).
- **Photos:** `public/photos/`. They are shown in black & white by CSS (`.bw`), so you can drop in colour photos and they convert automatically.
- **The route:** `lib/route.ts` (see below).

### Replacing the route
`lib/route.ts` holds two closed SVG loops (north and south) traced from the Strava screenshot, plus the start point and map labels. To use a GPX file instead: convert its lat/lon points to x/y (a simple equirectangular projection is fine), normalise to the viewBox size, and write them as `M x y L x y … Z` strings. Ask Claude to do this: *"Replace lib/route.ts with a path generated from this GPX file."*

**Privacy check:** the START marker sits near a residential area. If it is close to anyone's home, move it to a public landmark or set `showStart={false}` on `<RouteMap />`.

---

## 7. POPIA checklist (confirm with a legal adviser)

- ✅ Opt-in only. Two separate, **unticked** boxes (marketing emails, public display) + an 18+/guardian confirmation. Consent is timestamped.
- ✅ Minimal data: only first name + email are required.
- ✅ Plain-language privacy notice at `/privacy`.
- ✅ One-click unsubscribe in every email (`List-Unsubscribe` header and a confirm page), and a contact route for deletion.
- ✅ Emails are never public. Service-role key is server-only. Photo files have random UUID names.
- ✅ Honeypot field, input validation, file type/size checks and a basic rate limit on sign-up.
- ⚠️ **To do:** decide who the club's *information officer* is and ask a legal adviser whether you need to register with the Information Regulator. Review the privacy notice wording.
- ⚠️ Get consent from people who appear in public photos. Remove on request.
- ⚠️ The in-memory rate limit resets per server instance. For stronger protection, enable Vercel Firewall rate limiting on `/api/signup`.
- ⚠️ `member-photos` is a public bucket (random file names). Pending photos are reachable by anyone who has the exact URL, which only the server knows.

## 8. Notes and assumptions

- **Run times** (Wed 17:45, Sat 06:00) and the **6.5 km** distance are examples. Replace them.
- **Run reminders** are not emailed: leaders use the "Copy WhatsApp reminder" button. Only marathon and club-news emails are automatic.
- **Caps:** orders go through WhatsApp (`SITE.whatsappNumber`); no payment is taken on the site.
- The route was traced from a screenshot where part of the line was covered by a blur patch. It was smoothed through that gap, and a tiny side loop at the top right was simplified. A GPX file will be more exact.
- Fonts (Space Grotesk, JetBrains Mono) load from Google Fonts. To self-host, switch to `next/font`.

## Still needed from you

Real route GPX · logo file (SVG/PNG) · leader names, photos, one-liners · WhatsApp invite link and cap-order number · cap price and photos · real run times and meeting points · marathon names/dates and gallery photos · Instagram/TikTok handles · contact email · POPIA legal check · your story copy for `/about`.
