/*
  The home page: what the studio builds, the work it shows and the questions it answers.
  English is the source; French lives in src/i18n/fr.ts. "From" prices: ngn and xof are
  whole numbers (CFA at the studio's flat rate). Change a price here and the home page follows.
*/

export interface BuildType {
  id: string;
  name: string;
  blurb: string;
  ngn?: number;
  xof?: number;
  /** "Like BizQueen": a site the visitor can look at. */
  like?: string;
  tone?: "plain" | "mist" | "pink" | "dark";
  icon: "page" | "person" | "shop" | "calendar" | "bag" | "house" | "rocket" | "party" | "grid";
}

export const buildTypes: BuildType[] = [
  { id: "landing", name: "Landing page", blurb: "One page, one offer, one button. For a launch, a campaign or a single service.", ngn: 150000, xof: 60000, icon: "page" },
  { id: "portfolio", name: "Portfolio & creator site", blurb: "For UGC creators, photographers, makeup artists and freelancers who want to be booked.", ngn: 150000, xof: 60000, icon: "person" },
  { id: "business", name: "Business & service website", blurb: "Your services, your prices and a quote form, so customers know what to expect.", ngn: 300000, xof: 120000, like: "BizQueen", tone: "mist", icon: "shop" },
  { id: "booking", name: "Booking website", blurb: "Appointments and deposits for salons, lash techs, studios and clinics.", ngn: 350000, xof: 140000, like: "the installs on 99J", tone: "dark", icon: "calendar" },
  { id: "store", name: "Online store", blurb: "Cart, checkout and order tracking. Add an owner side to run it all yourself.", ngn: 450000, xof: 180000, like: "Superb Naturals", tone: "pink", icon: "bag" },
  { id: "realestate", name: "Real estate website", blurb: "Listings, search filters, photo galleries and viewing requests.", ngn: 600000, xof: 240000, like: "Brightdoor", icon: "house" },
  { id: "startup", name: "Startup & product site", blurb: "Tell your story, explain the product and collect a waitlist before launch.", ngn: 400000, xof: 160000, like: "ALERT NG", tone: "mist", icon: "rocket" },
  { id: "event", name: "Event website", blurb: "Weddings, birthdays and conferences, with RSVPs, the schedule, the venue and photos.", ngn: 100000, xof: 40000, icon: "party" },
  { id: "custom", name: "Something custom", blurb: "Dashboards, member areas, portals and web apps. Tell us the idea and we'll scope it.", tone: "dark", icon: "grid" },
];

export interface WorkItem {
  name: string;
  kind: string;
  type: "client" | "concept";
  label: string;
  image: string;
  href: string;
}

export const homeWork: WorkItem[] = [
  { name: "Superb Naturals", kind: "Online store", type: "client", label: "Live client", image: "/storefronts/superb-naturals.webp", href: "https://superbnaturals.com.ng" },
  { name: "99J", kind: "Full store + bookings", type: "concept", label: "Concept", image: "/storefronts/99j-luxe.webp", href: "/demos/99j/" },
  { name: "WOG Vintage", kind: "Online store", type: "client", label: "Live client", image: "/storefronts/wogvintage-hub-live3.webp", href: "https://wogvintage-hub.pages.dev" },
  { name: "Brightdoor", kind: "Real estate", type: "concept", label: "Concept", image: "/storefronts/brightdoor-phone.webp", href: "/concepts/brightdoor/" },
  { name: "ALERT NG", kind: "Startup site", type: "client", label: "Live client", image: "/storefronts/alert-ng-concept.webp", href: "https://stayalert.ng" },
  { name: "Arm Candy", kind: "Bag boutique", type: "concept", label: "Concept", image: "/storefronts/arm-candy-boutique.webp", href: "/demos/arm-candy/" },
  { name: "BizQueen", kind: "Service website", type: "client", label: "Client", image: "/storefronts/bizqueen-clean.webp", href: "/demos/bizqueen-cleaning/" },
  { name: "Sugarcoat", kind: "Bakery, order ahead", type: "concept", label: "Concept", image: "/storefronts/sugarcoat-slice.webp", href: "/demos/sugarcoat/" },
  { name: "Main Character", kind: "Fashion store", type: "concept", label: "Concept", image: "/storefronts/main-character-red.webp", href: "/demos/main-character/" },
];

export const HOME_FAQ = [
  {
    q: "How much does a website cost in Nigeria?",
    a: "Our websites start from ₦100,000 for an event page and ₦450,000 for an online store. Your exact price depends on what you need, and we send it before you pay anything.",
  },
  {
    q: "Do you work with clients outside Nigeria and Benin?",
    a: "Yes. We're based in Cotonou and build for businesses anywhere: Nigeria, Benin, francophone and anglophone Africa and beyond. International clients get a quote in US dollars.",
  },
  {
    q: "Can customers still order on WhatsApp?",
    a: "Yes. Orders can go straight to your WhatsApp, or customers can pay on the site. You choose what works for your business.",
  },
  {
    q: "Will I be able to update it myself?",
    a: "With an owner side, you add products, change prices and track orders from your phone. No coding needed.",
  },
];
