/*
  All copy comes from the DAMSTECHNOLOGIES brief. Keep within its limits:
  no live service, no police or government links, no user numbers, no launch date,
  no technical details.

  Confirmed by the client: Nigeria only, contact email, company link, legal pages as placeholders.
  Still to come: logo, waitlist Google Sheet, domain.
*/

// Google Apps Script web app URL that saves sign-ups to the client's own Google Sheet.
// Empty in the demo: the form still runs, but shows that sign-ups are not saved yet.
export const WAITLIST_URL = import.meta.env.VITE_WAITLIST_URL ?? ''

// Optional night-city photo for the hero (same image as the ALERT NG page on the DAMS site).
// Put the file in public/img/ and set the name here, e.g. 'night-city.jpg'.
export const HERO_PHOTO = ''

export const CONTACT_EMAIL = 'alertnigeria.ng@gmail.com'
export const COMPANY_URL = 'https://dams-technologies.vercel.app'
export const APP_URL = 'https://app.stayalert.ng'

export const PROBLEMS = [
  {icon: 'clock', title: 'Delayed information', text: 'News of an incident often arrives late, through forwarded messages and social media.'},
  {icon: 'users', title: 'Unaware communities', text: 'People close to a threat may not know it is happening around them.'},
  {icon: 'split', title: 'Fragmented communication', text: 'Reports are scattered across chats, posts and word of mouth, with no single trusted channel.'},
  {icon: 'eye', title: 'Limited emergency awareness', text: 'Unverified updates can cause confusion and unnecessary panic.'},
]

export const PILLARS = [
  {icon: 'bell', title: 'Emergency awareness', text: 'Helping people stay informed about incidents that could affect their safety.'},
  {icon: 'pin', title: 'Location-relevant communication', text: 'Making emergency information relevant to the areas potentially affected.'},
  {icon: 'network', title: 'Connected communities', text: 'Supporting better communication between communities and relevant authorities.'},
]

export const CATEGORIES = [
  {icon: 'bag', title: 'Robbery', text: 'Awareness of robbery and armed robbery incidents reported nearby.'},
  {icon: 'userx', title: 'Kidnapping', text: 'Information on kidnapping incidents that may affect an area.'},
  {icon: 'triangle', title: 'Violence', text: 'Awareness of violent incidents so people can avoid affected places.'},
  {icon: 'shield', title: 'Terrorism', text: 'Information about terrorism-related threats to public safety.'},
  {icon: 'fingerprint', title: 'Criminal activities', text: 'Awareness of other criminal activity in and around communities.'},
  {icon: 'siren', title: 'Other emergencies', text: 'General public safety emergencies that people should know about.'},
]

export const STEPS = [
  {title: 'Incident awareness', text: 'Information about security incidents and emergencies becomes available.'},
  {title: 'Relevant alerts', text: 'Relevant emergency information is communicated to potentially affected communities.'},
  {title: 'Authority awareness', text: 'Relevant authorities can be brought into the information-sharing process.'},
]

export const WHY = [
  'Greater awareness of nearby security threats',
  'More relevant emergency communication',
  'Improved access to public safety information',
  'Better communication between communities and relevant authorities',
  'A more organised approach to emergency awareness',
]

export const FAQ = [
  {q: 'What is ALERT NG?', a: 'ALERT NG is an emergency alerts and public safety platform being developed to improve access to timely, location-relevant information about security incidents and emergencies.'},
  {q: 'Is ALERT NG available yet?', a: 'ALERT NG is currently under development. Interested individuals can join the waitlist to receive updates about its availability.'},
  {q: 'What types of emergencies does ALERT NG cover?', a: 'The platform is being developed with several public safety categories in mind, including robbery, kidnapping, violence, terrorism-related threats and other emergencies.'},
  {q: 'Who is ALERT NG designed for?', a: 'The platform is intended to serve members of the public and support communication with relevant authorities.'},
  {q: 'Will ALERT NG provide location-based alerts?', a: 'Location-relevant emergency communication is one of the platform’s central objectives.'},
  {q: 'How can I get early access?', a: 'You can register through the waitlist form on this website.'},
  {q: 'Is ALERT NG affiliated with the police or government?', a: 'ALERT NG is being developed by DAMSTECHNOLOGIES. It is not affiliated with the police or any government or security agency.'},
]

