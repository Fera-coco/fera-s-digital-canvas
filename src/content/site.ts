/** WhatsApp number in international format without +, used for wa.me links. */
export const WHATSAPP_NUMBER = "2290161067468";

/*
  Superb Naturals is announcing its own launch (around 25 December 2026). Until then the
  studio site still shows the store, but its live link is switched off: tapping it says
  "Live soon". Set this to true once it has launched.
*/
export const SUPERB_NATURALS_LIVE = false;
/** True for a link to a client site whose launch is still a secret. */
export const isLiveSoon = (href?: string) => !SUPERB_NATURALS_LIVE && !!href && /superbnaturals\.com\.ng/i.test(href);

export const site = {
  studio: "Fera's Studio",
  person: "Peace Oluwaferanmi Segun-Babs",
  shortName: "Fera",
  role: "UX/UI designer & front-end developer",
  url: "https://ferasstudio.vercel.app",
  email: "helloferasstudio@gmail.com",
  phone: "+2290161067468",
  phoneDisplay: "+229 01 61 06 74 68",
  city: "Cotonou",
  country: "BJ",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/peace-segun-babs-961bbb365" },
    { label: "TikTok", href: "https://www.tiktok.com/@feras.studiowebdesign" },
  ],
  /** Shown in the site footer. */
  footerSocials: [
    { id: "tiktok", label: "TikTok", handle: "@feras.studiowebdesign", href: "https://www.tiktok.com/@feras.studiowebdesign" },
    { id: "instagram", label: "Instagram", handle: "@ferasstudiohq", href: "https://www.instagram.com/ferasstudiohq" },
    { id: "linkedin", label: "LinkedIn", handle: "Fera's Studio", href: "https://www.linkedin.com/company/146996330/" },
    { id: "x", label: "X", handle: "@fera_babs", href: "https://x.com/fera_babs" },
  ],
  /** The studio's own profiles (used in search data so Google and AI assistants connect them to the site). */
  studioProfiles: [
    "https://www.tiktok.com/@feras.studiowebdesign",
    "https://www.linkedin.com/company/146996330/",
    "https://www.instagram.com/ferasstudiohq",
  ],
} as const;

export const rooms = [
  { id: "entrance", path: "/gallery", no: "00", label: "Ticket desk", short: "Gallery", tone: "#141414", blurb: "Pick a visitor and walk the gallery." },
  { id: "collection", path: "/collection", no: "01", label: "The Collection", short: "Work", tone: "#C5B8F1", blurb: "Selected exhibits, from shipped builds to design studies." },
  { id: "curator", path: "/curator", no: "02", label: "The Curator", short: "About", tone: "#B9E2D1", blurb: "Who's behind the studio, and how she works." },
  { id: "studio", path: "/studio", no: "03", label: "The Studio", short: "Services", tone: "#F5ECA7", blurb: "What you can commission from Fera's Studio." },
  { id: "contact", path: "/contact", no: "04", label: "The Exit", short: "Contact", tone: "#F25CA2", blurb: "Leave a note in the guestbook." },
] as const;

export type Room = (typeof rooms)[number];
export type RoomId = Room["id"];

export const roomFor = (pathname: string): Room | undefined =>
  pathname.startsWith("/work/") ? rooms[1] : rooms.find((r) => r.path === pathname);

export const nextRoom = (id: RoomId): Room => rooms[(rooms.findIndex((r) => r.id === id) + 1) % rooms.length];

export const mailto = (subject: string, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;

/* The gallery walk sits between the ticket desk and the rooms. */
export const WALK = { path: "/visit", label: "The gallery walk", tone: "#C5B8F1" } as const;
