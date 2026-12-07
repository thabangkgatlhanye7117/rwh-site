import type { Metadata } from 'next'
import Image from 'next/image'
import Reveal from '@/components/Reveal'
import Logo from '@/components/Logo'

export const metadata: Metadata = { title: 'About', description: 'The story of RWH, Running With the Homies, a social run club in Meadowlands, Soweto.' }

export default function About() {
  return (
    <>
      {/* THE STORY: full-bleed photo with overlaid text (placeholder copy, replace with your real story) */}
      <section className="relative min-h-[620px] overflow-hidden bg-ink text-white">
        <Image src="/photos/crew-rain.webp" alt="The RWH crew running together on a wet road" fill priority sizes="100vw" className="bw object-cover opacity-45" />
        <div className="relative px-5 pb-12 pt-20">
          <span className="pill">The story</span>
          <h1 className="h-display mt-5 text-[9vw] leading-[1.05] sm:text-6xl">One year ago, a group of homies started running in Meadowlands.</h1>
          <h2 className="h-display mt-8 text-[9vw] leading-[1.05] sm:text-6xl">This is what they built.</h2>
          <p className="mt-10 max-w-sm text-[14px] leading-relaxed text-white/85">
            PLACEHOLDER COPY. A few friends started running the same streets every week. Same days, same people, a reason to show up. Today the crew is bigger, the routes are longer and the coffee is still the most important part. Replace this with your real story.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="on-light grain px-5 py-14 text-center">
        <Reveal>
          <div className="mx-auto grid h-36 w-44 place-items-center rounded-[50%] border-[3px] border-ink">
            <Logo className="h-16 w-[72px]" color="#0a0a0a" label={false} />
          </div>
          <span className="pill mt-8">Our mission</span>
          <h2 className="h-display mt-5 text-[9vw] sm:text-5xl">Building a crew where every mile is shared, not solo.</h2>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed">
            RWH is not a race team. It is a social club that happens to run. All paces, all levels, no one left behind. Some of us chase marathons, some of us chase the coffee after. Everyone is a homie.
          </p>
        </Reveal>
      </section>

      {/* ANNIVERSARY + FLAG */}
      <section className="grain-dark px-5 py-14 text-white">
        <div className="grid gap-4">
          <Reveal><div className="relative aspect-[4/5] overflow-hidden"><Image src="/photos/flag.webp" alt="A runner holding the RWH flag" fill sizes="100vw" className="bw object-cover" /></div></Reveal>
          <Reveal delay={90}><div className="relative aspect-[6/7] overflow-hidden"><Image src="/photos/anniversary.webp" alt="RWH one year anniversary cake" fill sizes="100vw" className="bw object-cover" /></div></Reveal>
        </div>
        <p className="mono mt-6 text-[12px] text-lime">1 year anniversary</p>
      </section>
    </>
  )
}
