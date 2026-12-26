/*
  Business websites wall (/websites). Phone screenshots live in public/storefronts/
  (540x1169 WebP, captured at 390px wide). Laptop screenshots of the first screen live in
  public/storefronts/laptop/<slug>.webp (1120x700, captured at 1440px wide). Each one opens the live site.
*/
export interface Storefront {
  slug: string;
  name: string;
  kind: string;
  href: string;
  external?: boolean;
  image: string;
}

/* The order is mixed on purpose: no two neighbours sell the same kind of thing or share a colour. */
export const storefronts: Storefront[] = [
  { slug: "savour", name: "Savour", kind: "Restaurant", href: "/demos/savour/", image: "/storefronts/savour.webp" },
  { slug: "roomful", name: "Roomful", kind: "Furniture and home decor", href: "/demos/roomful/", image: "/storefronts/roomful.webp" },
  { slug: "99j", name: "99J", kind: "Wigs and bundles", href: "/demos/99j/", image: "/storefronts/99j-luxe.webp" },
  { slug: "volt", name: "Volt", kind: "Gadgets", href: "/demos/volt/", image: "/storefronts/volt.webp" },
  { slug: "full-house", name: "Full House Events", kind: "Event planners", href: "/demos/full-house/", image: "/storefronts/full-house.webp" },
  { slug: "sugarcoat", name: "Sugarcoat", kind: "Cakes and pastries", href: "/demos/sugarcoat/", image: "/storefronts/sugarcoat-slice.webp" },
  { slug: "regal", name: "Regal", kind: "Men's native wear", href: "/demos/regal/", image: "/storefronts/regal.webp" },
  { slug: "arm-candy", name: "arm candy", kind: "Handbags", href: "/demos/arm-candy/", image: "/storefronts/arm-candy-boutique.webp" },
  { slug: "brightdoor", name: "Brightdoor Homes", kind: "Real estate", href: "/concepts/brightdoor/", image: "/storefronts/brightdoor.webp" },
  { slug: "velvet", name: "Velvet", kind: "Perfumes", href: "/demos/velvet/", image: "/storefronts/velvet.webp" },
  { slug: "zino-martins", name: "Zino Martins", kind: "Photographer", href: "/demos/zino-martins/", image: "/storefronts/zino-martins.webp" },
  { slug: "wogvintage-hub", name: "WOGVINTAGE HUB", kind: "Vintage clothing", href: "https://wogvintage-hub.pages.dev/", external: true, image: "/storefronts/wogvintage-hub-live3.webp" },
  { slug: "superb-naturals", name: "Superb Naturals", kind: "Natural hair care", href: "https://superbnaturals.com.ng", external: true, image: "/storefronts/superb-naturals.webp" },
  { slug: "alert-ng", name: "ALERT NG", kind: "Safety app waitlist", href: "https://stayalert.ng", external: true, image: "/storefronts/alert-ng-concept.webp" },
  { slug: "mina-cole", name: "Mina Cole", kind: "Women's shoes", href: "/demos/mina-cole/", image: "/storefronts/mina-cole.webp" },
  { slug: "bizqueen-cleaning", name: "BizQueen Cleaning", kind: "Cleaning services", href: "/demos/bizqueen-cleaning/", image: "/storefronts/bizqueen-clean.webp" },
  { slug: "teak-and-thread", name: "Teak & Thread", kind: "Furniture made in Lagos", href: "/demos/teak-and-thread/", image: "/storefronts/teak-and-thread.webp" },
  { slug: "main-character", name: "Main Character", kind: "Women's clothing", href: "/demos/main-character/", image: "/storefronts/main-character-red.webp" },
];
