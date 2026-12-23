/*
  The Fera's Studio price list (introductory guide prices).
  Source: "Fera's Studio Services and Pricing Catalogue". Edit prices here and the
  Studio room updates. ngn and xof are whole numbers; set from: true for "From …" prices
  and per: "month" for monthly services.
*/

import { WHATSAPP_NUMBER } from "./site";

export type Currency = "NGN" | "XOF";

export interface PriceItem {
  name: string;
  includes: string;
  ngn: number;
  xof: number;
  from?: boolean;
  per?: "month" | "update";
  /** Add-on prices shown as "+₦20,000". */
  plus?: boolean;
  /** What comes free with the package. */
  free?: string;
  /** Christmas sale price, shown only while the sale is on (see christmasSale). */
  sale?: { ngn: number; xof: number };
}

export interface PriceGroup {
  id: string;
  no: string;
  verb: string; // BUILD, IMPROVE…
  title: string;
  for: string;
  tone: string; // tailwind bg class
  items: PriceItem[];
  extras?: { title: string; items: PriceItem[] };
  notes: string[];
}

export const priceGroups: PriceGroup[] = [
  {
    id: "build",
    no: "01",
    verb: "Build",
    title: "Websites & digital platforms",
    for: "For businesses, creators and events that need a website, anywhere in the world. Every price is a starting point: you get an exact quote for what you need. Outside Nigeria and Benin, we quote in US dollars.",
    tone: "bg-coral",
    items: [
      { name: "Event website", includes: "Weddings, birthdays and conferences: RSVPs, the schedule, the venue and photos.", ngn: 100000, xof: 40000, from: true },
      { name: "Landing page", includes: "One page for one thing: a product launch, an event, a sale or a personal brand.", ngn: 150000, xof: 60000, from: true },
      { name: "Portfolio & creator site", includes: "For UGC creators, photographers, makeup artists and freelancers who want to be booked.", ngn: 150000, xof: 60000, from: true },
      { name: "Business website", includes: "Up to 5 pages. Customers see your services and prices, then book you or request a quote. Every booking comes to your email.", ngn: 300000, xof: 120000, from: true },
      { name: "Booking website", includes: "Appointments and deposits for salons, lash techs, studios and clinics, with every booking in one place.", ngn: 350000, xof: 140000, from: true },
      { name: "Startup & product site", includes: "Tell your story, explain the product and collect a waitlist before launch.", ngn: 400000, xof: 160000, from: true },
      { name: "Online store", includes: "Customers add to cart and pay on the site. Every order comes to your email, and we add your new products.", ngn: 450000, xof: 180000, from: true },
      { name: "Real estate website", includes: "Listings, search filters, photo galleries and viewing requests.", ngn: 600000, xof: 240000, from: true },
      { name: "Full store", includes: "Everything in the Online store, plus your own admin panel (add products, mark sold out, see orders) and order tracking for your customers.", ngn: 650000, xof: 260000, from: true },
      { name: "Website redesign", includes: "A visual and structural refresh of an existing website, quoted according to its size and condition.", ngn: 120000, xof: 48000, from: true },
      { name: "Custom interactive website", includes: "A fully custom design, new or as a complete redesign of an existing site, with an interactive 3D homepage and animations throughout. Quoted according to the number of pages and features.", ngn: 400000, xof: 160000, from: true },
    ],
    extras: {
      title: "Website add-ons",
      items: [
        { name: "Booking dashboard", includes: "For a business website: see and manage every booking in one place.", ngn: 150000, xof: 60000, plus: true },
        { name: "Extra page", includes: "One more page on any website.", ngn: 20000, xof: 8000, plus: true },
        { name: "Business email", includes: "An email address on your own domain.", ngn: 20000, xof: 8000, plus: true },
        { name: "Store product update", includes: "We add up to 10 products to your store in each update.", ngn: 5000, xof: 2000, per: "update" },
        { name: "Upgrade to Full store", includes: "Already on the Online store? Move up to the Full store by paying the difference.", ngn: 200000, xof: 80000 },
      ],
    },
    notes: [
      "Every package includes 30 days of free fixes after launch.",
      "A business website typically takes 5 to 7 working days once all content and information have been supplied. Larger projects may take longer.",
      "Unless a package includes it, domain registration, hosting, paid integrations, premium plugins and other third-party charges are paid separately by the client.",
    ],
  },
  {
    id: "improve",
    no: "02",
    verb: "Improve",
    title: "Website audits, SEO & optimisation",
    for: "For businesses that already have a website but want to improve its clarity, usability and performance.",
    tone: "bg-lavender",
    items: [
      { name: "Quick website review", includes: "A focused review of key pages with practical observations and priority fixes.", ngn: 20000, xof: 9000 },
      { name: "Comprehensive website audit", includes: "User experience, mobile usability, navigation, content clarity and overall quality, with a report, screenshots and prioritised recommendations.", ngn: 50000, xof: 22000 },
      { name: "Website improvement", includes: "Implementing the improvements agreed during an audit or consultation.", ngn: 100000, xof: 44000, from: true },
      { name: "Basic SEO setup", includes: "Page titles, meta descriptions, headings, image alt text and basic search setup.", ngn: 45000, xof: 20000 },
      { name: "Website maintenance", includes: "Routine updates and basic checks for an existing website.", ngn: 30000, xof: 13000, per: "month" },
    ],
    notes: ["SEO improves the technical and content foundations of a website. Specific search rankings or traffic levels can't be guaranteed."],
  },
  {
    id: "automate",
    no: "03",
    verb: "Automate",
    title: "Simple business workflow automation",
    for: "For businesses that want to reduce repetitive admin and connect everyday tools.",
    tone: "bg-mint",
    items: [
      { name: "Basic workflow automation", includes: "One simple workflow, such as sending form submissions to Google Sheets or notifying you when a new enquiry arrives.", ngn: 60000, xof: 26000 },
      { name: "Multi-step workflow", includes: "A connected workflow across several steps or apps, scoped and priced by complexity.", ngn: 100000, xof: 44000, from: true },
    ],
    notes: [
      "Includes planning, setup, testing and handover. Examples: enquiry notifications, lead organisation and simple email responses.",
      "Complex integrations are quoted separately. Paid software, API usage and third-party subscriptions are not included.",
    ],
  },
  {
    id: "grow",
    no: "04",
    verb: "Grow",
    title: "Social media & content",
    for: "For businesses that need a more consistent, organised and professional social media presence.",
    tone: "bg-blush",
    items: [
      { name: "Social profile setup", includes: "Set up or organise one social media profile with essential business information.", ngn: 20000, xof: 9000 },
      { name: "Social media revamp", includes: "Refresh the profile details, bio, links, highlights and visual direction for one platform.", ngn: 35000, xof: 15000 },
      { name: "Content calendar", includes: "A practical content plan with suggested topics and a posting schedule.", ngn: 25000, xof: 11000 },
      { name: "Single promotional graphic", includes: "One social media promotional design.", ngn: 8000, xof: 3500 },
      { name: "5-graphic package", includes: "Five branded social media graphics.", ngn: 30000, xof: 13000 },
      { name: "10-graphic package", includes: "Ten branded social media graphics.", ngn: 50000, xof: 22000 },
      { name: "Content starter pack", includes: "A content calendar, 8 graphics and captions.", ngn: 55000, xof: 24000 },
      { name: "Monthly social media management", includes: "One platform: up to 8 feed posts, 4 story designs, captions, scheduling and a monthly summary.", ngn: 80000, xof: 35000, per: "month" },
    ],
    notes: ["Unless agreed otherwise, photography, video production, paid advertising, influencer fees and extensive community management are not included."],
  },
  {
    id: "get-found",
    no: "05",
    verb: "Get found",
    title: "Google Business & local visibility",
    for: "For businesses that want customers to find accurate information about them on Google.",
    tone: "bg-butter",
    items: [
      { name: "Google Business Profile setup", includes: "Profile creation or setup help, business details, categories and basic information.", ngn: 25000, xof: 11000 },
      { name: "Google Business Profile optimisation", includes: "Improve an existing profile's information, services, description, images and completeness.", ngn: 35000, xof: 15000 },
      { name: "Local SEO starter", includes: "Foundational local search improvements for your website and business presence.", ngn: 60000, xof: 26000 },
    ],
    notes: [
      "Google Business Profile is free; the fee covers professional setup or optimisation. Eligibility and verification follow Google's requirements, and placement or ranking can't be guaranteed.",
    ],
  },
  {
    id: "establish",
    no: "06",
    verb: "Establish",
    title: "Essential business tools",
    for: "For businesses that need simple tools to communicate clearly and present their products or services.",
    tone: "bg-peach",
    items: [
      { name: "WhatsApp Business setup", includes: "Business profile, description, hours, catalogue guidance and essential settings.", ngn: 20000, xof: 9000 },
      { name: "Digital product catalogue", includes: "A neatly designed digital catalogue for up to 20 products, using your images and details.", ngn: 45000, xof: 20000 },
      { name: "Digital business card", includes: "A shareable digital contact card with your business details and links.", ngn: 15000, xof: 7000 },
    ],
    notes: [],
  },
];

export const howItWorks = [
  { title: "Enquiry and brief", text: "Tell us about your business, your goals and what you need." },
  { title: "Scope and quote", text: "We confirm the deliverables, timeline and final price before work begins." },
  { title: "Deposit and kickoff", text: "A 60% deposit secures the project and starts the work." },
  { title: "Design and delivery", text: "We share progress, gather your feedback and complete the agreed work." },
  { title: "Final payment and handover", text: "The remaining 40% is paid before final files, credentials or website handover." },
];

export const terms = [
  "Monthly services are paid at the start of each service period.",
  "Website projects include two reasonable rounds of revisions. New features, major scope changes or extra revision rounds may cost more.",
  "You provide accurate business information, copy, images, product details and any account access needed. Delays in materials or feedback can affect the timeline.",
  "Domain registration, hosting, paid software, plugins, API usage, advertising spend and other third-party costs are not included unless stated.",
  "Work outside the agreed scope is discussed and quoted before it starts.",
  "All prices are introductory and may be reviewed as the studio grows.",
];

export const money = (n: number, c: Currency) =>
  c === "NGN" ? `₦${n.toLocaleString("en-NG")}` : `CFA ${n.toLocaleString("en-NG")}`;

/** Price parts for display. Pass onSale = isSaleOn() to get the Christmas price where there is one. */
export const formatPrice = (item: PriceItem, c: Currency, onSale = false) => {
  const n = c === "NGN" ? item.ngn : item.xof;
  const s = onSale && item.sale ? (c === "NGN" ? item.sale.ngn : item.sale.xof) : undefined;
  return {
    lead: item.from ? "From" : "",
    amount: (item.plus ? "+" : "") + money(s ?? n, c),
    was: s !== undefined ? money(n, c) : "",
    per: item.per === "month" ? "/ month" : item.per === "update" ? "/ update" : "",
  };
};

/*
  The Christmas sale: 25% off every website, Monday 14 to Sunday 20 December 2026
  (Africa/Lagos, UTC+1), pay 50% to start. Everything about it (the bar, the home
  page section, the struck-through prices) switches off by itself at the end.
*/
export const christmasSale = {
  start: Date.parse("2026-12-14T00:00:00+01:00"),
  end: Date.parse("2026-12-21T00:00:00+01:00"), // the first moment after Sunday 20 December
  percent: 25,
  deposit: 50,
};

export const isSaleOn = (now: number = Date.now()) => now >= christmasSale.start && now < christmasSale.end;

/** Every website is on sale: the four fixed-price packages get cards, the quoted ones ("From") a line below. */
export const salePackages = priceGroups[0].items.filter((i) => i.sale && !i.from);
export const saleFromItems = priceGroups[0].items.filter((i) => i.sale && i.from);

export const whatsapp = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/** Lowest price in a group, for "from" summaries. */
export const fromPrice = (g: PriceGroup, c: Currency) => money(Math.min(...g.items.map((i) => (c === "NGN" ? i.ngn : i.xof))), c);
