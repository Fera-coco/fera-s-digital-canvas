/*
  The storefront wall (/storefronts). Phone screenshots live in public/storefronts/ (540x1169 WebP,
  captured at 390px wide). Concepts are invented brands; client stores are real.
*/
export interface Storefront {
  slug: string;
  name: string;
  kind: string;
  status: "Concept" | "Client";
  href: string;
  external?: boolean;
  image: string;
}

export const storefronts: Storefront[] = [
  { slug: "ola-hair", name: "Ola Hair Atelier", kind: "Luxury wigs", status: "Concept", href: "/demos/ola-hair/", image: "/storefronts/ola-hair.webp" },
  { slug: "maison-ayo", name: "Maison Ayo", kind: "Leather handbags", status: "Concept", href: "/demos/maison-ayo/", image: "/storefronts/maison-ayo.webp" },
  { slug: "superb-naturals", name: "Superb Naturals", kind: "Natural hair care", status: "Client", href: "https://superbnaturals.com.ng", external: true, image: "/storefronts/superb-naturals.webp" },
  { slug: "honey-oven", name: "Honey & Oven", kind: "Cakes and pastries", status: "Concept", href: "/demos/honey-oven/", image: "/storefronts/honey-oven.webp" },
  { slug: "asa-woman", name: "Àṣà Woman", kind: "Women's clothing", status: "Concept", href: "/demos/asa-woman/", image: "/storefronts/asa-woman.webp" },
  { slug: "brightdoor", name: "Brightdoor Homes", kind: "Lagos real estate", status: "Concept", href: "/concepts/brightdoor/", image: "/storefronts/brightdoor.webp" },
];
