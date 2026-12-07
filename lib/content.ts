// ─────────────────────────────────────────────────────────────────────────────
// ALL placeholder + site-wide content lives here. Replace the values marked
// "PLACEHOLDER" with real details. When Supabase is configured, runs, marathons,
// members, gallery photos and the quote of the week come from the database
// instead (see lib/data.ts); the values below are the fallback.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  name: 'RWH',
  fullName: 'Running With the Homies',
  tagline: 'Miles. Shared.',
  area: 'Meadowlands, Soweto',
  // PLACEHOLDER: your real WhatsApp group invite link
  whatsappInvite: 'https://chat.whatsapp.com/PLACEHOLDER',
  // PLACEHOLDER: WhatsApp number for cap orders, international format, no "+" (e.g. 27821234567)
  whatsappNumber: '27000000000',
  // PLACEHOLDER: social handles
  instagram: 'https://instagram.com/PLACEHOLDER',
  tiktok: 'https://tiktok.com/@PLACEHOLDER',
  // PLACEHOLDER: contact for POPIA requests, sponsors, etc.
  contactEmail: 'hello@example.com',
  // PLACEHOLDER: set once you know the price
  capPrice: 'R000',
}

export type RunItem = {
  id: string
  run_date: string // ISO date-time (start)
  meeting_point: string
  maps_url: string | null
  distance_km: number | null
  pace_notes: string | null
  notes: string | null
}

export type MarathonItem = {
  id: string
  name: string
  race_date: string
  location: string | null
  info_url: string | null
  notes: string | null
}

export type GalleryPhoto = { id: string; image_url: string; caption: string | null; year: number | null; marathon: string | null }
export type MemberItem = { id: string; first_name: string; photo_url: string | null; why_i_run: string | null }
export type QuoteItem = { quote: string; first_name: string; photo_url: string | null }

// next Wednesday / Saturday at a given hour, from "now" (Africa/Johannesburg = UTC+2)
function nextOccurrence(weekday: number, hour: number, minute = 0): Date {
  const now = new Date()
  // work in SAST by shifting
  const sast = new Date(now.getTime() + 2 * 3600 * 1000)
  const d = new Date(Date.UTC(sast.getUTCFullYear(), sast.getUTCMonth(), sast.getUTCDate(), hour, minute))
  const diff = (weekday - sast.getUTCDay() + 7) % 7
  d.setUTCDate(d.getUTCDate() + diff)
  if (d.getTime() <= sast.getTime()) d.setUTCDate(d.getUTCDate() + 7)
  return new Date(d.getTime() - 2 * 3600 * 1000) // back to a real instant
}

// PLACEHOLDER run schedule (example times; edit or manage in Supabase)
export function placeholderRuns(): RunItem[] {
  const wed = nextOccurrence(3, 17, 45)
  const sat = nextOccurrence(6, 6, 0)
  const runs: RunItem[] = [
    { id: 'p-wed', run_date: wed.toISOString(), meeting_point: 'PLACEHOLDER meeting point, Meadowlands Zone 2', maps_url: null, distance_km: 6, pace_notes: 'Easy pace. All levels. No one gets left behind.', notes: null },
    { id: 'p-sat', run_date: sat.toISOString(), meeting_point: 'PLACEHOLDER meeting point, Meadowlands Zone 2', maps_url: null, distance_km: 8, pace_notes: 'Social pace, coffee after.', notes: null },
  ]
  // a following week so the "upcoming" list has more than two rows
  const wed2 = new Date(wed.getTime() + 7 * 864e5), sat2 = new Date(sat.getTime() + 7 * 864e5)
  runs.push({ ...runs[0], id: 'p-wed2', run_date: wed2.toISOString() }, { ...runs[1], id: 'p-sat2', run_date: sat2.toISOString() })
  return runs.sort((a, b) => +new Date(a.run_date) - +new Date(b.run_date))
}

// PLACEHOLDER marathons
export const placeholderMarathons: MarathonItem[] = [
  { id: 'm1', name: 'PLACEHOLDER Marathon One', race_date: '2027-02-21', location: 'City, South Africa', info_url: null, notes: 'Details to come.' },
  { id: 'm2', name: 'PLACEHOLDER Marathon Two', race_date: '2027-06-13', location: 'City, South Africa', info_url: null, notes: 'Details to come.' },
]

// PLACEHOLDER gallery (swap for real finish-line photos; managed in Supabase marathon_photos)
export const placeholderGallery: GalleryPhoto[] = [
  { id: 'g1', image_url: '/photos/crew-street.webp', caption: 'PLACEHOLDER race photo', year: 2026, marathon: 'Marathon' },
  { id: 'g2', image_url: '/photos/flag.webp', caption: 'PLACEHOLDER race photo', year: 2026, marathon: 'Marathon' },
  { id: 'g3', image_url: '/photos/crew-rain.webp', caption: 'PLACEHOLDER race photo', year: 2025, marathon: 'Marathon' },
  { id: 'g4', image_url: '/photos/anniversary.webp', caption: 'PLACEHOLDER race photo', year: 2025, marathon: 'Marathon' },
]

// PLACEHOLDER leaders
export const leaders = [
  { name: 'PLACEHOLDER Leader One', role: 'Run lead', line: 'Sets the pace, knows every road in Meadowlands.', photo: null as string | null },
  { name: 'PLACEHOLDER Leader Two', role: 'Run lead', line: 'Keeps the back of the group moving and laughing.', photo: null as string | null },
  { name: 'PLACEHOLDER Leader Three', role: 'Community', line: 'Brings the crew together on and off the road.', photo: null as string | null },
]

// PLACEHOLDER members (used until the database has approved members)
export const placeholderMembers: MemberItem[] = [
  { id: 'x1', first_name: 'Placeholder A.', photo_url: null, why_i_run: 'Because the road is better with the homies.' },
  { id: 'x2', first_name: 'Placeholder B.', photo_url: null, why_i_run: 'Started for fitness, stayed for the people.' },
  { id: 'x3', first_name: 'Placeholder C.', photo_url: null, why_i_run: 'Rain or shine, Saturday is for running.' },
]

export const placeholderQuote: QuoteItem = {
  quote: 'Started for the fitness. Stayed for the homies.',
  first_name: 'Placeholder',
  photo_url: null,
}

export const stats = [
  { n: '2', unit: 'x', label: 'Runs per week', caption: 'Wednesday and Saturday. Same time, every week.' },
  { n: '30', unit: '+', label: 'Runners', caption: 'You will know everyone’s name.' }, // PLACEHOLDER number
  { n: '1', unit: '', label: 'Crew', caption: 'All paces. All levels. Coffee after.' },
]

export const weekCards = [
  { title: 'Wednesday Run', sub: 'Midweek reset', body: 'Easy pace, all levels. Lace up after work and run it off with the crew.', img: '/photos/crew-rain.webp' },
  { title: 'Saturday Run', sub: 'The big one', body: 'The full crew, the full route. Rain or shine we show up.', img: '/photos/crew-street.webp' },
  { title: 'Coffee After', sub: 'After every run', body: 'The most important 15 minutes of the run. Nobody is going anywhere.', img: '/photos/flag.webp' },
]

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/runs', label: 'Runs & Races' },
  { href: '/#crew', label: 'The Crew' },
  { href: '/#caps', label: 'Caps' },
  { href: '/about', label: 'About' },
  { href: '/#join', label: 'Join' },
]
