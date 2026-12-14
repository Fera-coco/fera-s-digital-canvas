/*
  Everything the owner may want to change lives here.
  Confirmed by the owner so far: services (deep and industrial cleaning), areas (Lagos and
  outside Lagos), customers reach her on WhatsApp, brand colours blue and white.
  The "included" lists and FAQ answers are typical for these services and must be checked
  with her before launch.
*/

// Her WhatsApp number in international format, no plus or spaces (e.g. 2348012345678).
// Left empty in the demo: WhatsApp then asks which chat to send the message to.
export const WHATSAPP = '2349034265426'

// Confirmed by the owner (Dec 2026): CAC registration, address, email, two new services
// she also offers (furniture washing, rug cleaning), quotes instead of fixed prices, order by WhatsApp, email or call.
export const PHONE = '+2349034265426'
export const PHONE_SHOW = '0903 426 5426'
export const EMAIL = 'bqcleaningservices25@gmail.com'
export const ADDRESS = '25 Oke Baale Street, Corner Bus Stop, Sangotedo, Ajah, Lagos'
export const CAC = 'BN 8456653'
export const mail = (subject: string, body: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

export const SERVICES = [
  {
    id: 'deep',
    name: 'Deep cleaning',
    icon: 'spray',
    line: 'The top-to-bottom clean your space has been waiting for. Every corner, every surface, the spots a regular clean skips.',
    included: ['Kitchens: cabinets inside and out, tiles, grease', 'Bathrooms and toilets: scale, stains, grout', 'Floors scrubbed, mopped and polished', 'Windows, frames and glass', 'Dust removed from high places, fans and fittings', 'Doors, switches and handles wiped down'],
  },
  {
    id: 'industrial',
    name: 'Industrial cleaning',
    icon: 'factory',
    line: 'Heavy-duty cleaning for factories, warehouses, offices and new buildings, planned around how your site works.',
    included: ['Factory and warehouse floors', 'Offices and staff areas', 'After-construction and renovation clean-up', 'Washrooms and canteens', 'Walls, glass and high surfaces', 'Waste and debris cleared from the site'],
  },
  {
    id: 'construction',
    name: 'After-construction',
    icon: 'crane',
    line: 'Dust, paint splashes and cement cleared from new and renovated buildings before you move in.',
    included: [],
  },
  {
    id: 'furniture',
    name: 'Furniture washing',
    icon: 'sofa',
    line: 'Sofas and chairs washed, stains lifted and the fabric left fresh.',
    included: [],
  },
  {
    id: 'rug',
    name: 'Rug cleaning',
    icon: 'rug',
    line: 'Rugs and carpets deep washed, dried and brought back to life.',
    included: [],
  },
] as const

export const REVIEWS = [
  {quote: 'Bisola in actual facts you did incredible well.', name: 'Mrs Jennifer C.'},
  {quote: 'Great job ma.', name: 'Zizi C.'},
] as const

export const SPACES = [
  {id: 'Home', icon: 'home', sizes: ['Self-contain or 1 bedroom', '2 to 3 bedrooms', '4+ bedrooms or duplex']},
  {id: 'Office', icon: 'office', sizes: ['Small office (1 to 3 rooms)', 'One floor', 'Whole building']},
  {id: 'Factory or warehouse', icon: 'factory', sizes: ['Small site', 'Medium site', 'Large site']},
  {id: 'New building', icon: 'crane', sizes: ['One flat or house', 'A few units', 'Whole estate or block']},
  {id: 'Shop or business', icon: 'shop', sizes: ['Small shop', 'Medium space', 'Large space']},
  {id: 'Something else', icon: 'dots', sizes: ['Small', 'Medium', 'Large']},
] as const

export const WHEN = ['As soon as possible', 'This week', 'Next week', 'I have a date in mind'] as const

export const ROOMS = [
  {name: 'Kitchen', items: ['Cabinets cleaned inside and out', 'Grease removed from walls and tiles', 'Cooker and hood degreased', 'Sink and taps descaled', 'Floor scrubbed into the corners']},
  {name: 'Bathroom', items: ['Toilet cleaned and disinfected', 'Scale removed from taps and shower', 'Tiles and grout scrubbed', 'Mirrors and glass polished', 'Drains cleared of hair and dirt']},
  {name: 'Floors', items: ['Swept and vacuumed', 'Stains treated', 'Tiles and terrazzo scrubbed', 'Skirting boards wiped', 'Mopped and left to dry streak-free']},
  {name: 'Windows', items: ['Glass cleaned inside', 'Frames and tracks cleared', 'Burglary proofs dusted', 'Curtain rails wiped', 'Sills washed']},
  {name: 'Offices', items: ['Desks and chairs wiped down', 'Dust cleared from shelves and fittings', 'Kitchenette and toilets cleaned', 'Bins emptied', 'Floors and rugs cleaned']},
  {name: 'Sites', items: ['Floors cleared of dust and debris', 'Paint and cement splashes removed', 'Windows and frames cleaned', 'Toilets and washrooms cleaned', 'Waste bagged and removed']},
] as const

// Used by the area checker. Anything not on this list gets the "outside Lagos" answer.
export const LAGOS_AREAS = [
  'Agege', 'Ajah', 'Alimosho', 'Amuwo Odofin', 'Anthony', 'Apapa', 'Badagry', 'Banana Island', 'Egbeda', 'Epe', 'Festac', 'Gbagada', 'Ibeju-Lekki', 'Idimu', 'Ikeja', 'Ikorodu', 'Ikotun', 'Ikoyi', 'Ilupeju', 'Isolo', 'Ketu', 'Lagos Island', 'Lekki', 'Magodo', 'Maryland', 'Mushin', 'Ogba', 'Ogudu', 'Ojo', 'Ojodu', 'Ojota', 'Oshodi', 'Sangotedo', 'Somolu', 'Surulere', 'Victoria Island', 'VI', 'Yaba', 'Ikota', 'Chevron', 'Ogombo', 'Berger', 'Opebi', 'Allen', 'Obalende', 'Ebute Metta', 'Iyana Ipaja', 'Ijora', 'Ijesha', 'Okota', 'Ejigbo',
]

export const FAQ = [
  {q: 'Do you work outside Lagos?', a: 'Yes. We work across Lagos and outside Lagos. Send us your location on WhatsApp and we will confirm the plan for your site.'},
  {q: 'How do I get a price?', a: 'Use the quote form on this page, or message us on WhatsApp with the type of space, its size and your location. We will reply with your quote.'},
  {q: 'What is the difference between deep cleaning and a regular clean?', a: 'A regular clean keeps a space tidy. A deep clean goes into the places that get missed: inside cabinets, behind appliances, grout, high fittings and built-up stains.'},
  {q: 'Do you clean new buildings after construction?', a: 'Yes, after-construction clean-up is part of our industrial cleaning. Tell us how many units and where the site is.'},
  {q: 'What should I do before you arrive?', a: 'Put away valuables and personal documents, and let us know about any surfaces that need special care. We handle the rest.'},
]
