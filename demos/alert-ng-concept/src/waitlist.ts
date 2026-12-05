import {useSyncExternalStore} from 'react'
import {WAITLIST_URL} from './content'

/* Two-step waitlist, like a one-field signup: the email is saved first, then name and
   state are added to the same entry. Shared by the hero and the waitlist section. */
type Step = 'email' | 'details' | 'done'
type State = {step: Step; email: string; sending: boolean; error: string}

let state: State = {step: 'email', email: '', sending: false, error: ''}
const subs = new Set<() => void>()
const set = (p: Partial<State>) => {
  state = {...state, ...p}
  subs.forEach((f) => f())
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const send = async (data: Record<string, string>) => {
  if (!WAITLIST_URL) return new Promise((r) => setTimeout(r, 700))
  await fetch(WAITLIST_URL, {method: 'POST', mode: 'no-cors', body: new URLSearchParams({...data, source: window.location.href})})
}

export async function joinWithEmail(raw: string, trap = '') {
  const email = raw.trim().toLowerCase()
  if (!EMAIL_RE.test(email)) return set({error: 'Please enter a valid email address.'})
  if (trap) return set({step: 'done'})
  set({sending: true, error: '', email})
  try {
    await send({email, consent: 'yes'})
    set({step: 'details', sending: false})
  } catch {
    set({sending: false, error: 'Something went wrong. Please try again.'})
  }
}

export async function addDetails(name: string, region: string) {
  if (name.trim().length < 2) return set({error: 'Please enter your full name.'})
  set({sending: true, error: ''})
  try {
    await send({email: state.email, name: name.trim().slice(0, 120), state: region, country: 'Nigeria', consent: 'yes'})
    set({step: 'done', sending: false})
  } catch {
    set({sending: false, error: 'Something went wrong. Please try again.'})
  }
}

export const clearError = () => state.error && set({error: ''})

export function useWaitlist() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => state,
  )
}

export const NG_STATES = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara']
