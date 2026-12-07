import type { Metadata } from 'next'
import { SITE } from '@/lib/content'

export const metadata: Metadata = { title: 'Privacy notice', description: 'How RWH collects and uses your personal information under POPIA.' }

// Plain-language POPIA notice. Have a legal adviser review before launch.
export default function Privacy() {
  const li = 'border-t border-ink/20 py-4'
  return (
    <section className="on-light grain px-5 pb-16 pt-12">
      <span className="pill">POPIA</span>
      <h1 className="h-display mt-4 text-[11vw] sm:text-6xl">Privacy notice</h1>
      <p className="mono mt-3 text-[11px] text-mute">Last updated: {new Date().toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' })}</p>

      <div className="mt-8 max-w-prose space-y-0 text-[15px] leading-relaxed">
        <p className="pb-4">
          {SITE.fullName} (“RWH”, “we”) is a social run club in Meadowlands, Soweto. This notice explains what personal information we collect when you join our member list, why, and what your rights are under the Protection of Personal Information Act (POPIA).
        </p>
        <div className={li}><h2 className="h-display text-xl">What we collect</h2>
          <p className="mt-2">Your first name and email address (required). Optionally, a photo and a short “why I run” line. We do not collect your ID number, address or payment details through this site.</p></div>
        <div className={li}><h2 className="h-display text-xl">Why we collect it</h2>
          <p className="mt-2">If you tick the first box, we email you about upcoming marathons and club news. If you tick the second box, we show your first name, photo and quote on this website (for example in “Latest members” or “Quote of the week”) after a leader approves it. You can say yes to one, both or neither beyond the required details.</p></div>
        <div className={li}><h2 className="h-display text-xl">Who can see it</h2>
          <p className="mt-2">Your email is never shown publicly. It is seen only by club leaders and by the service providers we use to host this site and send emails (our database host and email service). Only your first name, photo and quote appear on the website, and only if you consented.</p></div>
        <div className={li}><h2 className="h-display text-xl">How long we keep it</h2>
          <p className="mt-2">Until you ask us to delete it or you unsubscribe and ask for removal. We review the list regularly and remove inactive entries.</p></div>
        <div className={li}><h2 className="h-display text-xl">Under 18</h2>
          <p className="mt-2">You must be 18 or older, or have a parent or guardian’s permission, to join the member list.</p></div>
        <div className={li}><h2 className="h-display text-xl">Your rights</h2>
          <p className="mt-2">You can ask to see, correct or delete your information, withdraw consent, or unsubscribe at any time. Every email has an unsubscribe link. To change or remove your entry or photo, email <a className="underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> or message a leader. If you are unhappy with how we handle your information you may complain to the Information Regulator (inforeg.org.za).</p></div>
        <div className={li}><h2 className="h-display text-xl">Photos from runs</h2>
          <p className="mt-2">If you appear in a photo from a run or race and want it removed from this site, tell a leader or email us and we will take it down.</p></div>
      </div>
    </section>
  )
}
