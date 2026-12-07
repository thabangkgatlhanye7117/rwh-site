import type { Metadata } from 'next'
import Gallery from '@/components/Gallery'
import Reveal from '@/components/Reveal'
import { getUpcomingRuns, getUpcomingMarathons, getGallery } from '@/lib/data'

export const metadata: Metadata = { title: 'Runs & Races', description: 'Upcoming RWH runs and marathons, plus photos from the races we have run.' }
export const revalidate = 60

const TZ = 'Africa/Johannesburg'
const dateOf = (iso: string) => new Date(iso).toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short', timeZone: TZ })
const timeOf = (iso: string) => new Date(iso).toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ })

export default async function RunsPage() {
  const [{ runs, placeholder }, marathons, gallery] = await Promise.all([getUpcomingRuns(12), getUpcomingMarathons(), getGallery()])

  return (
    <>
      <section className="on-light grain px-5 pb-10 pt-12">
        <span className="pill">The calendar</span>
        <h1 className="h-display mt-4 text-[12vw] sm:text-7xl">Runs &amp;<br />races</h1>
        <p className="mt-5 text-[16px]">Every Wednesday and Saturday we run. A few times a year we take it to a start line.</p>
      </section>

      {/* UPCOMING RUNS */}
      <section className="on-light grain px-5 pb-12">
        <div className="flex items-center justify-between">
          <h2 className="h-display text-3xl">Upcoming runs</h2>
          {placeholder && <span className="mono text-[10px] text-mute">Example times</span>}
        </div>
        <ul className="mt-4 border-t border-ink">
          {runs.map((r) => (
            <li key={r.id} className="border-b border-ink/30 py-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="h-display text-2xl">{dateOf(r.run_date)}</p>
                <p className="mono text-[14px]">{timeOf(r.run_date)}</p>
              </div>
              <p className="mt-1 text-[14px]">{r.meeting_point}</p>
              <p className="mono mt-1 text-[11px] text-mute">{r.distance_km ? `${r.distance_km} km` : ''}{r.pace_notes ? ` · ${r.pace_notes}` : ''}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* UPCOMING MARATHONS */}
      <section className="grain-dark px-5 py-12 text-white">
        <span className="pill bg-white text-ink">Race day</span>
        <h2 className="h-display mt-4 text-[10vw] sm:text-6xl">Upcoming<br />marathons</h2>
        <ul className="mt-8">
          {marathons.map((m) => (
            <li key={m.id} className="border-t border-white/25 py-5">
              <p className="mono text-[12px] text-lime">{new Date(m.race_date + 'T00:00:00').toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <h3 className="mt-1 text-2xl font-normal">{m.name}</h3>
              <p className="mt-1 text-[14px] text-white/55">{m.location}{m.notes ? ` · ${m.notes}` : ''}</p>
              {m.info_url && <a href={m.info_url} target="_blank" rel="noopener noreferrer" className="mono mt-2 inline-block text-[12px] underline">Race info →</a>}
            </li>
          ))}
        </ul>
      </section>

      {/* GALLERY */}
      <section className="on-light grain px-5 py-12">
        <Reveal>
          <span className="pill">Marathon gallery</span>
          <h2 className="h-display mt-4 text-[10vw] sm:text-6xl">Finish lines.<br />Shared.</h2>
        </Reveal>
        <div className="mt-8"><Gallery photos={gallery} /></div>
      </section>
    </>
  )
}
