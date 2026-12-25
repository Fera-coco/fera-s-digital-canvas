/*
  Business websites wall (/websites). Phone screenshots live in public/storefronts/
  (540x1169 WebP, captured at 390px wide). Each one opens the live site.
*/
export interface Storefront {
  slug: string;
  name: string;
  kind: string;
  href: string;
  external?: boolean;
  image: string;
}

export const storefronts: Storefront[] = [
  { slug: "99j", name: "99J", kind: "Wigs and bundles", href: "/demos/99j/", image: "/storefronts/99j-luxe.webp" },
  { slug: "zino-martins", name: "Zino Martins", kind: "Photographer", href: "/demos/zino-martins/", image: "/storefronts/zino-martins.webp" },
  { slug: "full-house", name: "Full House Events", kind: "Event planners", href: "/demos/full-house/", image: "/storefronts/full-house.webp" },
  { slug: "fullbar", name: "Fullbar", kind: "Power banks and gadgets", href: "/demos/fullbar/", image: "/storefronts/fullbar.webp" },
  { slug: "broad-street", name: "Broad Street", kind: "Men's native wear", href: "/demos/broad-street/", image: "/storefronts/broad-street.webp" },
  { slug: "second-helping", name: "Second Helping", kind: "Restaurant", href: "/demos/second-helping/", image: "/storefronts/second-helping.webp" },
  { slug: "good-side", name: "Good Side", kind: "Barbershop", href: "/demos/good-side/", image: "/storefronts/good-side.webp" },
  { slug: "linger", name: "Linger", kind: "Perfume and body oils", href: "/demos/linger/", image: "/storefronts/linger.webp" },
  { slug: "ruby-dale", name: "Ruby Dale", kind: "Makeup artist", href: "/demos/ruby-dale/", image: "/storefronts/ruby-dale.webp" },
  { slug: "mina-cole", name: "Mina Cole", kind: "Women's shoes", href: "/demos/mina-cole/", image: "/storefronts/mina-cole.webp" },
  { slug: "teak-and-thread", name: "Teak & Thread", kind: "Furniture made in Lagos", href: "/demos/teak-and-thread/", image: "/storefronts/teak-and-thread.webp" },
  { slug: "roomful", name: "Roomful", kind: "Furniture and home decor", href: "/demos/roomful/", image: "/storefronts/roomful.webp" },
  { slug: "superb-naturals", name: "Superb Naturals", kind: "Natural hair care", href: "https://superbnaturals.com.ng", external: true, image: "/storefronts/superb-naturals.webp" },
  { slug: "arm-candy", name: "arm candy", kind: "Handbags", href: "/demos/arm-candy/", image: "/storefronts/arm-candy-boutique.webp" },
  { slug: "wogvintage-hub", name: "WOGVINTAGE HUB", kind: "Vintage clothing", href: "https://wogvintage-hub.pages.dev/", external: true, image: "/storefronts/wogvintage-hub-live3.webp" },
  { slug: "sugarcoat", name: "Sugarcoat", kind: "Cakes and pastries", href: "/demos/sugarcoat/", image: "/storefronts/sugarcoat-slice.webp" },
  { slug: "bizqueen-cleaning", name: "BizQueen Cleaning", kind: "Cleaning services", href: "/demos/bizqueen-cleaning/", image: "/storefronts/bizqueen-clean.webp" },
  { slug: "main-character", name: "Main Character", kind: "Women's clothing", href: "/demos/main-character/", image: "/storefronts/main-character-red.webp" },
  { slug: "brightdoor", name: "Brightdoor Homes", kind: "Real estate", href: "/concepts/brightdoor/", image: "/storefronts/brightdoor.webp" },
  { slug: "alert-ng", name: "ALERT NG", kind: "Safety app waitlist", href: "/demos/alert-ng-concept/", image: "/storefronts/alert-ng-concept.webp" },
];
