import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/Reveal'
import RouteMap from '@/components/RouteMap'
import NextRunCard from '@/components/NextRunCard'
import SignupForm from '@/components/SignupForm'
import { getUpcomingRuns, getLatestMembers, getQuoteOfWeek } from '@/lib/data'
import { SITE, stats, weekCards, leaders } from '@/lib/content'

export const revalidate = 60 // refresh database-backed content every minute

export default async function Home() {
  const [{ runs, placeholder: runsPlaceholder }, { members }, quote] = await Promise.all([
    getUpcomingRuns(1), getLatestMembers(10), getQuoteOfWeek(),
  ])
  const next = runs[0]
  const waCap = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to order an RWH cap")}`

  return (
    <>
      {/* HERO */}
      <section className="relative h-[calc(100svh-56px-88px)] min-h-[440px] overflow-hidden bg-ink">
        <Image src="/photos/crew-street.webp" alt="The RWH crew running through Meadowlands in the rain" fill priority sizes="100vw" className="bw object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-10 text-white">
          <span className="pill pill-lime">Meadowlands, Soweto</span>
          <h1 className="h-display mt-4 text-[13vw] sm:text-7xl">Miles.<br />Shared.</h1>
          <p className="mt-4 max-w-sm text-[15px] text-white/85">Wednesdays and Saturdays. All paces, all levels. Coffee after.</p>
        </div>
      </section>

      {/* NEXT RUN */}
      <section className="grain px-5 py-12" id="next-run">
        <Reveal>
          <NextRunCard run={next} placeholder={runsPlaceholder} />
          <p className="mono mt-4 text-center text-[12px]"><Link href="/runs" className="underline">See all runs and races →</Link></p>
        </Reveal>
      </section>

      {/* WHAT IS RWH */}
      <section className="on-light grain px-5 pb-14 pt-4">
        <Reveal>
          <h2 className="h-display text-[10vw] sm:text-6xl">What is RWH?</h2>
          <p className="mt-6 text-[22px] font-normal leading-snug sm:text-3xl">
            A run club, but really a crew. Same people, same streets, twice a week. <span className="text-black/25">The decisions are already made. You just show up.</span>
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <div className="flex items-center gap-5 border border-ink/15 bg-[#efefed] p-5">
                <div className="h-display text-[64px] font-light leading-none">{s.n}<span className="text-[40px]">{s.unit}</span></div>
                <div>
                  <p className="h-display text-lg">{s.label}</p>
                  <p className="text-[13px] text-mute">{s.caption}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* A WEEK WITH RWH */}
      <section className="grain-dark px-5 py-14 text-white">
        <Reveal><span className="pill bg-white text-ink">How it works</span>
          <h2 className="h-display mt-4 text-[10vw] sm:text-6xl">A week with RWH</h2></Reveal>
        <div className="mt-8 grid gap-5">
          {weekCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <article className="relative bg-black">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={c.img} alt="" fill sizes="(max-width:768px) 100vw, 600px" className="bw object-cover" />
                  <span className="absolute right-3 top-3 text-2xl text-white" aria-hidden="true">↗</span>
                </div>
                <div className="p-5">
                  <h3 className="text-3xl font-normal">{c.title}</h3>
                  <p className="mono mt-1 text-[12px] text-lime">{c.sub}</p>
                  <p className="mt-2 text-[14px] text-white/55">{c.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHERE WE RUN */}
      <section className="grain-dark border-t border-white/10 px-5 py-14 text-white" id="route">
        <span className="pill bg-white text-ink">Where we run</span>
        <h2 className="h-display mt-4 text-[10vw] sm:text-6xl">Our streets.<br /><span className="text-lime">Route. Shared.</span></h2>
        <div className="mt-8"><RouteMap /></div>
        <div className="mx-auto mt-6 flex max-w-md items-center gap-5 border border-white/15 p-5">
          <div className="h-display shrink-0 whitespace-nowrap text-[48px] leading-none">6.5<span className="text-[24px]"> km</span></div>
          <div>
            <p className="h-display text-lg">The usual loop</p>
            <p className="text-[13px] text-white/50">Meadowlands, Soweto. Placeholder distance. Real figure coming.</p>
          </div>
        </div>
      </section>

      {/* QUOTE OF THE WEEK */}
      {quote && (
        <section className="on-light grain px-5 py-14">
          <Reveal>
            <span className="pill">Quote of the week</span>
            <div className="mt-6 text-5xl leading-none" aria-hidden="true">“</div>
            <blockquote className="h-display -mt-1 text-[8.5vw] leading-[1.08] sm:text-5xl">{quote.quote}</blockquote>
            <div className="mt-6 flex items-center gap-3">
              {quote.photo_url ? (
                <Image src={quote.photo_url} alt="" width={48} height={48} className="bw h-12 w-12 object-cover" />
              ) : <div className="grid h-12 w-12 place-items-center bg-ink text-lime">{quote.first_name.charAt(0) || 'R'}</div>}
              <p className="mono text-[12px]">{quote.first_name}<br /><span className="text-mute">RWH member</span></p>
            </div>
          </Reveal>
        </section>
      )}

      {/* LATEST MEMBERS */}
      <section className="on-light grain border-t border-ink/10 py-14">
        <Reveal className="px-5">
          <span className="pill">What members say</span>
          <h2 className="h-display mt-4 text-[10vw] sm:text-6xl">Glory. Shared.</h2>
          <p className="mono mt-3 text-[11px] text-mute">Newest members · swipe →</p>
        </Reveal>
        <div className="mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none]">
          {members.map((m) => (
            <article key={m.id} className="grain flex min-h-[260px] w-[78vw] max-w-[320px] shrink-0 snap-start flex-col justify-between border border-ink/15 p-5">
              <div>
                <div className="text-3xl leading-none" aria-hidden="true">“</div>
                <p className="mt-3 text-[16px] leading-snug">{m.why_i_run || 'Running with the homies.'}</p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                {m.photo_url ? <Image src={m.photo_url} alt="" width={40} height={40} className="bw h-10 w-10 object-cover" />
                  : <div className="grid h-10 w-10 place-items-center bg-ink text-sm text-lime">{m.first_name.charAt(0)}</div>}
                <div><p className="text-[15px] font-medium">{m.first_name}</p><p className="mono text-[10px] text-mute">RWH member</p></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* THE CREW */}
      <section className="on-light grain px-5 pb-14 pt-6" id="crew">
        <Reveal><span className="pill">Leadership</span>
          <h2 className="h-display mt-4 text-[10vw] sm:text-6xl">Meet the crew</h2></Reveal>
        <div className="mt-8 grid gap-6">
          {leaders.map((l, i) => (
            <Reveal key={l.name} delay={i * 90}>
              <article>
                <div className="grid aspect-[4/5] place-items-center bg-ink text-white/20">
                  <span className="mono text-[11px]">Photo placeholder</span>
                </div>
                <h3 className="h-display mt-3 text-2xl">{l.name}</h3>
                <p className="mono text-[11px] text-mute">{l.role}</p>
                <p className="mt-1 text-[14px]">{l.line}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CAPS */}
      <section className="grain-dark px-5 py-14 text-white" id="caps">
        <Reveal>
          <span className="pill bg-white text-ink">Merch</span>
          <h2 className="h-display mt-4 text-[10vw] sm:text-6xl">Rep the<br />homies</h2>
        </Reveal>
        <Reveal delay={90}>
          <div className="mt-8 bg-black">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/photos/caps.webp" alt="Pile of black RWH five-panel caps with the white hexagon monogram" fill sizes="(max-width:768px) 100vw, 600px" className="bw object-cover" />
            </div>
            <div className="p-5">
              <h3 className="text-3xl font-normal">RWH cap</h3>
              <p className="mono mt-1 text-[12px] text-lime">{SITE.capPrice} · Black five-panel</p>
              <p className="mt-2 text-[14px] text-white/55">Members only drop. Order on WhatsApp and a leader will arrange collection.</p>
              <a href={waCap} target="_blank" rel="noopener noreferrer" className="mono mt-5 block bg-lime py-4 text-center text-[13px] font-semibold text-ink">Order on WhatsApp</a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* JOIN */}
      <section className="grain px-5 py-14" id="join">
        <Reveal><SignupForm /></Reveal>
      </section>
    </>
  )
}
