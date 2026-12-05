import {CONTACT_EMAIL} from './content'

/* Placeholder legal pages, as the brief allows, until DAMSTECHNOLOGIES supplies approved copy. */
const PRIVACY = [
  ['What we collect', 'When you join the waitlist we collect your email address, your full name and, if you choose, your state.'],
  ['Why we collect it', 'We use this information only to send you updates about ALERT NG and to let you know when the platform becomes available.'],
  ['Who sees it', 'Your details are kept by DAMSTECHNOLOGIES and are not sold or shared with third parties for marketing.'],
  ['Your choices', 'You can unsubscribe from updates at any time, or ask us to delete your details, by contacting us.'],
]
const TERMS = [
  ['About this website', 'This website introduces ALERT NG, an emergency alerts and public safety platform under development by DAMSTECHNOLOGIES.'],
  ['Not an emergency service', 'ALERT NG is not yet operational and does not currently provide live alerts or emergency protection. In an emergency, contact your local emergency services.'],
  ['No official affiliation', 'ALERT NG has no official partnership with the police or any government or security agency.'],
  ['Changes', 'Information on this website may change as the product develops.'],
]

export function Legal({kind}: {kind: 'privacy' | 'terms'}) {
  const items = kind === 'privacy' ? PRIVACY : TERMS
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <a href="#home" className="text-sm font-medium text-hazard underline underline-offset-4">← Back to home</a>
      <h1 className="display mt-6 text-4xl sm:text-6xl">{kind === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}</h1>
      <p className="mt-4 rounded border border-white/10 bg-coal px-4 py-3 text-sm text-mute">Placeholder pending approved legal copy from DAMSTECHNOLOGIES.</p>
      <div className="mt-10 space-y-8">
        {items.map(([h, t]) => (
          <section key={h}>
            <h2 className="font-display text-xl font-bold">{h}</h2>
            <p className="mt-2 text-mute">{t}</p>
          </section>
        ))}
        <section>
          <h2 className="font-display text-xl font-bold">Contact</h2>
          <p className="mt-2 text-mute">{CONTACT_EMAIL ? <>Email us at <a className="text-bone underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</> : 'Contact details will be added here.'}</p>
        </section>
      </div>
    </main>
  )
}
