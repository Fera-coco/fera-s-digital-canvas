import {CONTACT_EMAIL} from './content'

/* Placeholder legal pages, as the brief allows, until DAMSTECHNOLOGIES supplies approved copy. */
const PRIVACY = [
  ['What we collect', 'When you join the waitlist we collect your full name, email address, country and, if you choose, your city or state.'],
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
      <a href="#home" className="text-sm font-medium text-volt">← Back to home</a>
      <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{kind === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}</h1>
      <p className="mt-4 rounded-xl border border-line bg-mist px-4 py-3 text-sm text-slate">Placeholder pending approved legal copy from DAMSTECHNOLOGIES.</p>
      <div className="mt-10 space-y-8">
        {items.map(([h, t]) => (
          <section key={h}>
            <h2 className="text-xl font-semibold">{h}</h2>
            <p className="mt-2 text-slate">{t}</p>
          </section>
        ))}
        <section>
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-slate">{CONTACT_EMAIL ? <>Email us at <a className="text-navy underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</> : 'Contact details will be added here.'}</p>
        </section>
      </div>
    </main>
  )
}
