import { Link, NavLink, useLocation } from "react-router-dom";
import { img, movingIn, short, naira, type Listing, type Area } from "../data/listings";
import { actions, useStore } from "../lib/store";
import { THEME } from "../theme";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function Logo({ light = false }: { light?: boolean }) {
  const signs = THEME === "signs";
  const door = light || signs ? "rgb(var(--gold))" : "rgb(var(--ink))";
  const knob = light || signs ? "rgb(var(--ink))" : "rgb(var(--gold))";
  return (
    <Link to="/" className={cx("flex items-center gap-2.5", light || signs ? "text-gold" : "text-ink")} aria-label="Brightdoor Homes, home">
      <svg viewBox="0 0 24 32" className="h-8 w-6" aria-hidden>
        <path d="M0 12a12 12 0 0 1 24 0v20H0Z" fill={door} />
        <circle cx="18" cy="19" r="2" fill={knob} />
      </svg>
      <span className={cx("font-display font-extrabold tracking-tight", signs ? "text-[26px] uppercase [font-stretch:75%]" : "text-[22px]")}>Brightdoor</span>
    </Link>
  );
}

export function DemoBanner() {
  return (
    <div className="bg-ink px-4 py-2 text-center text-[12px] text-cream/85">
      Concept website by <a className="font-semibold text-gold underline-offset-2 hover:underline" href="https://ferasportfolio.vercel.app">Fera's Studio</a>. Listings, prices and agents are samples.
    </div>
  );
}

export function Header() {
  const { saved, compare } = useStore();
  const loc = useLocation();
  const signs = THEME === "signs";
  const dealNow = loc.pathname === "/homes" ? new URLSearchParams(loc.search).get("deal") : null;
  const base = signs ? "px-3 py-1.5 text-[13px] font-extrabold uppercase tracking-wide transition" : "rounded-full px-2.5 py-2 text-sm font-semibold sm:px-3 transition";
  const on = signs ? "bg-gold text-ink" : "bg-forest-soft text-ink";
  const off = signs ? "text-gold/85 hover:text-gold" : "text-ink/75 hover:text-ink";
  const pill = (active: boolean) => cx(base, active ? on : off);
  const link = ({ isActive }: { isActive: boolean }) => pill(isActive);
  return (
    <header className={cx("sticky top-0 z-40", signs ? "bg-ink" : "border-b-[1.5px] border-dashed border-ink/60 bg-cream/95 backdrop-blur")}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-6">
        <Logo />
        <nav className="flex items-center gap-1" aria-label="Main">
          <NavLink to="/" end className={link}>Home</NavLink>
          <Link to="/homes?deal=rent" className={pill(dealNow === "rent")}>Rent</Link>
          <Link to="/homes?deal=sale" className={cx(pill(dealNow === "sale"), "hidden sm:inline-flex")}>Buy</Link>
          <NavLink to="/compare" className={link}>
            Saved{saved.length + compare.length > 0 && <span className="ml-1.5 rounded-full bg-clay px-1.5 text-[11px] text-white">{saved.length}</span>}
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => cx(link({ isActive }), "hidden md:inline-flex")}>Owner login</NavLink>
        </nav>
      </div>
      {signs && <div className="checker h-3" aria-hidden />}
    </header>
  );
}

export function Footer() {
  return (
    <footer className={cx("mt-20 bg-ink text-paper/80", THEME === "signs" && "border-t-[12px] border-gold")}>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <Logo light />
          <p className="mt-3 max-w-xs text-sm">Lagos homes with the full price upfront. Every fee listed before you inspect.</p>
        </div>
        <div className="text-sm">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-paper/50">Explore</p>
          <ul className="mt-3 space-y-2">
            <li><Link to="/homes?deal=rent" className="hover:text-paper">Homes to rent</Link></li>
            <li><Link to="/homes?deal=sale" className="hover:text-paper">Homes for sale</Link></li>
            <li><Link to="/dashboard" className="hover:text-paper">Owner dashboard</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-paper/50">About this site</p>
          <p className="mt-3">
            A concept by <a href="https://ferasportfolio.vercel.app" className="font-semibold text-gold hover:underline">Fera's Studio</a>, built to show what a Lagos estate agency website can do. Photos from Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Heart({ slug, className }: { slug: string; className?: string }) {
  const { saved } = useStore();
  const on = saved.includes(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        actions.toggleSaved(slug);
      }}
      aria-pressed={on}
      aria-label={on ? "Remove from saved" : "Save this home"}
      className={cx("grid h-10 w-10 place-items-center rounded-full bg-paper/95 shadow-card transition hover:scale-105", className)}
    >
      <svg viewBox="0 0 24 24" className={cx("h-5 w-5", on ? "fill-clay stroke-clay" : "fill-none stroke-ink")} strokeWidth="2">
        <path d="M12 20s-7-4.5-9.3-9A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5c-2.3 4.5-9.3 9-9.3 9Z" />
      </svg>
    </button>
  );
}

/** One horizontal bar showing where the move-in money goes. */
export function FeeBar({ l, thin = false }: { l: Listing; thin?: boolean }) {
  const m = movingIn(l);
  if (!m) return null;
  return (
    <div className={cx("flex w-full overflow-hidden rounded-full bg-sand", thin ? "h-1.5" : "h-3")} aria-hidden>
      {m.lines.map((x) => (
        <span key={x.key} className={cx(x.color, x.refundable && "bg-[repeating-linear-gradient(135deg,rgb(var(--lagoon))_0_4px,rgb(var(--paper))_4px_8px)]")} style={{ width: `${(x.amount / m.total) * 100}%` }} />
      ))}
    </div>
  );
}

export function PriceLine({ l, big = false }: { l: Listing; big?: boolean }) {
  const m = movingIn(l);
  return (
    <div>
      <p className={cx("font-display font-extrabold tracking-tight", big ? "text-3xl" : "text-xl")}>
        {big ? naira(l.price) : short(l.price)}
        {l.deal === "rent" && <span className="font-sans text-sm font-medium text-stone"> / year</span>}
      </p>
      {m && (
        <p className="mt-1 inline-flex items-center gap-2 border-y border-dashed border-ink/40 py-0.5 font-mono text-[12px] text-ink">
          MOVE-IN TOTAL <span className="font-bold">{big ? naira(m.total) : short(m.total)}</span>
        </p>
      )}
    </div>
  );
}

export function ListingCard({ l, active, onHover }: { l: Listing; active?: boolean; onHover?: (slug: string | null) => void }) {
  return (
    <Link
      to={`/homes/${l.slug}`}
      onMouseEnter={() => onHover?.(l.slug)}
      onMouseLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(l.slug)}
      className={cx(
        "group block overflow-hidden bg-paper transition hover:-translate-y-1",
        THEME === "signs" ? "border-[3px] border-ink shadow-pop" : "rounded-2xl shadow-card",
        active && "ring-2 ring-clay",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <img src={img(l.images[0], 800)} alt={`${l.title} in ${l.area}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-paper/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider">{l.deal === "rent" ? "To rent" : "For sale"}</span>
          {l.verified && (
            <span className="inline-flex -rotate-3 items-center gap-1 rounded border-2 border-clay bg-paper/95 px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-clay">
              <Check /> Verified
            </span>
          )}
          {l.status !== "Available" && <span className="rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold">{l.status}</span>}
        </div>
        <Heart slug={l.slug} className="absolute right-3 top-3" />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <PriceLine l={l} />
          <p className="pt-1 text-right text-[12px] text-stone">{l.listedDaysAgo === 1 ? "Listed yesterday" : `Listed ${l.listedDaysAgo} days ago`}</p>
        </div>
        {l.deal === "rent" && <div className="mt-3"><FeeBar l={l} thin /></div>}
        <h3 className="mt-3 font-semibold leading-snug">{l.title}</h3>
        <p className="text-sm text-stone">{l.area} · {l.street}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-medium text-ink/80">
          <span>{l.beds} bed</span>
          <span>{l.baths} bath</span>
          <span>{l.sqm} m²</span>
          <span className="inline-flex items-center gap-1 text-ink"><BoltIcon className="h-3.5 w-3.5 text-clay" /> {l.power.split(",")[0].split(" plus")[0]}</span>
        </div>
      </div>
    </Link>
  );
}

export const Check = () => (
  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
    <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* A schematic Lagos map: mainland, lagoon, the island and Lekki peninsula. */
/* Line icons, 24px grid, drawn with currentColor so they take the text colour. */
const I = ({ children, className = "h-5 w-5" }: { children: React.ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {children}
  </svg>
);
export const BoltIcon = ({ className }: { className?: string }) => <I className={className}><path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2Z" /></I>;
export const DropIcon = ({ className }: { className?: string }) => <I className={className}><path d="M12 2.8s6.5 7 6.5 11.7a6.5 6.5 0 0 1-13 0C5.5 9.8 12 2.8 12 2.8Z" /><path d="M9 15a3 3 0 0 0 3 3" /></I>;
export const ShieldIcon = ({ className }: { className?: string }) => <I className={className}><path d="M12 2.5 4.5 5.5v6c0 4.7 3.2 8.6 7.5 10 4.3-1.4 7.5-5.3 7.5-10v-6L12 2.5Z" /><path d="m8.8 12 2.2 2.2 4.3-4.4" /></I>;
export const TickIcon = ({ className = "h-4 w-4" }: { className?: string }) => <I className={className}><path d="m5 12.5 4.5 4.5L19 7.5" /></I>;
export const DotsIcon = ({ className = "h-4 w-4" }: { className?: string }) => <I className={className}><path d="M6 12h.01M12 12h.01M18 12h.01" strokeWidth="3" /></I>;
export const AlertIcon = ({ className = "h-4 w-4" }: { className?: string }) => <I className={className}><path d="M12 7v6M12 17h.01" strokeWidth="2.4" /></I>;
export const SparkIcon = ({ className = "h-3.5 w-3.5" }: { className?: string }) => <I className={className}><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" /></I>;

export const AREA_POS: Record<Area, [number, number]> = {
  Ikorodu: [80, 13],
  Ogba: [14, 9],
  Egbeda: [7, 30],
  Surulere: [31, 45],
  Sangotedo: [79, 83],
  "Ikeja GRA": [24, 19],
  Gbagada: [33, 34],
  Yaba: [43, 47],
  Ikoyi: [50, 66],
  "Victoria Island": [42, 77],
  "Lekki Phase 1": [61, 75],
  Ikate: [71, 74],
  Ajah: [88, 75],
};

export function LagosMap({ items, active, onHover }: { items: Listing[]; active?: string | null; onHover?: (s: string | null) => void; compact?: boolean }) {
  const byArea = new Map<Area, Listing[]>();
  items.forEach((l) => byArea.set(l.area, [...(byArea.get(l.area) ?? []), l]));
  return (
    <div className={cx("relative aspect-[5/4] w-full overflow-hidden bg-lagoon", THEME === "signs" ? "border-[3px] border-ink" : "rounded-2xl")}>
      <svg viewBox="0 0 1000 800" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgb(var(--ink))" strokeOpacity=".06" />
          </pattern>
        </defs>
        {/* mainland */}
        <path d="M0 0h1000v300c-90 30-160 40-260 60-90 18-160 70-260 80-90 10-150-20-230 10-90 34-160 30-250 20Z" fill="var(--land)" />
        <path d="M0 0h1000v300c-90 30-160 40-260 60-90 18-160 70-260 80-90 10-150-20-230 10-90 34-160 30-250 20Z" fill="url(#grid)" />
        {/* island + lekki peninsula */}
        <path d="M300 520c60-30 130-40 200-30 50 8 90 30 150 30 110 0 220-40 350-30v170H260c-10-50 0-100 40-140Z" fill="var(--land)" />
        <path d="M300 520c60-30 130-40 200-30 50 8 90 30 150 30 110 0 220-40 350-30v170H260c-10-50 0-100 40-140Z" fill="url(#grid)" />
        {/* atlantic */}
        <path d="M0 690c200-20 420 10 640-10 140-12 250-5 360 0v120H0Z" fill="var(--sea)" opacity=".8" />
        {/* roads */}
        <path d="M210 120c40 90 100 160 160 230 50 60 90 110 120 170" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" opacity=".9" />
        <path d="M430 610c120-10 260-20 520-10" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" opacity=".9" />
        <path d="M455 500c-10 40-20 70-30 105" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".9" />
        <text x="560" y="455" fontSize="22" fill="rgb(var(--ink))" opacity=".4" fontFamily="Space Mono, monospace">LAGOS LAGOON</text>
        <text x="80" y="760" fontSize="22" fill="rgb(var(--ink))" opacity=".4" fontFamily="Space Mono, monospace">ATLANTIC OCEAN</text>
      </svg>
      {(Object.keys(AREA_POS) as Area[]).map((area) => {
        const [x, y] = AREA_POS[area];
        const here = byArea.get(area) ?? [];
        return (
          <div key={area} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
            <p className={cx("pointer-events-none mb-1 whitespace-nowrap text-center text-[11px] font-semibold", here.length ? "text-ink/70" : "text-ink/35")}>{area}</p>
            <div className="flex flex-col items-center gap-1">
              {here.map((l) => (
                <Link
                  key={l.slug}
                  to={`/homes/${l.slug}`}
                  onMouseEnter={() => onHover?.(l.slug)}
                  onMouseLeave={() => onHover?.(null)}
                  aria-label={`${l.title}, ${short(l.price)}`}
                  className={cx(
                    "whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-bold shadow-card transition",
                    active === l.slug ? "z-10 scale-110 bg-clay text-white" : l.deal === "rent" ? "bg-paper text-ink hover:bg-ink hover:text-paper" : "bg-ink text-paper hover:bg-clay",
                  )}
                >
                  {short(l.price)}
                </Link>
              ))}
            </div>
          </div>
        );
      })}
      <div className="absolute bottom-3 left-3 flex gap-2 rounded-full bg-paper/90 px-3 py-1.5 text-[11px] font-semibold">
        <span className="flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-full border border-ink/30 bg-paper" /> Rent / year</span>
        <span className="flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-full bg-ink" /> Sale</span>
      </div>
    </div>
  );
}
