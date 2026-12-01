import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AREAS, img, listings, movingIn, short, type Area, type Deal, type Listing } from "../data/listings";
import { SparkIcon, cx } from "./ui";

/* ---------- shared helpers ---------- */

/** A number that counts to its new value instead of jumping. */
export function CountUp({ value, format = (n: number) => n.toLocaleString("en-NG"), ms = 700, from }: { value: number; format?: (n: number) => string; ms?: number; from?: number }) {
  const [shown, setShown] = useState(from ?? value);
  const last = useRef(from ?? value);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = last.current;
    if (reduce || start === value) { setShown(value); last.current = value; return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      const v = start + (value - start) * e;
      setShown(v);
      last.current = v;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return <>{format(Math.round(shown))}</>;
}

/** Till-tape strip that scrolls under the hero. */
export function Ticker() {
  const items = ["Total shown upfront", "Every fee listed before you inspect", "Papers checked before you pay", "Caution deposit marked refundable", "Agency and legal fees itemised", "Inspections booked on WhatsApp"];
  return (
    <div className="overflow-hidden border-y-[1.5px] border-ink bg-gold py-3 font-mono text-[13px] font-bold uppercase tracking-[0.08em]" aria-hidden="true">
      <div className="ticker flex w-max gap-10">
        {[...items, ...items].map((x, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">{x}<SparkIcon /></span>
        ))}
      </div>
    </div>
  );
}

const rentals = listings.filter((l) => l.deal === "rent");
const totalOf = (l: Listing) => (l.deal === "rent" ? movingIn(l)!.total : l.price);
const range = (ls: Listing[]) => {
  const v = ls.map(totalOf).sort((a, b) => a - b);
  return { lo: v[0], hi: v[v.length - 1] };
};
const fmtRange = (lo: number, hi: number) => (lo === hi ? short(lo) : `${short(lo)} – ${short(hi)}`);

function Tap({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on}
      className={cx("border-[1.5px] border-ink px-3.5 py-2 font-mono text-[13px] uppercase transition", on ? "bg-ink text-paper" : "bg-paper hover:bg-gold")}>
      {children}
    </button>
  );
}

/* ---------- 1. Three-tap estimate ---------- */

const REGIONS: { name: string; areas: Area[] }[] = [
  { name: "Island", areas: ["Ikoyi", "Victoria Island", "Lekki Phase 1", "Ikate"] },
  { name: "Lekki–Ajah", areas: ["Ajah", "Sangotedo"] },
  { name: "Mainland", areas: ["Yaba", "Surulere", "Gbagada", "Ikeja GRA", "Ogba"] },
  { name: "Outskirts", areas: ["Egbeda", "Ikorodu"] },
];

export function Estimator() {
  const [deal, setDeal] = useState<Deal>("rent");
  const [region, setRegion] = useState(REGIONS[2].name);
  const [beds, setBeds] = useState(1);

  const res = useMemo(() => {
    const areas = REGIONS.find((r) => r.name === region)!.areas;
    const pool = listings.filter((l) => l.deal === deal);
    const exact = pool.filter((l) => areas.includes(l.area) && (beds >= 4 ? l.beds >= 4 : l.beds === beds));
    if (exact.length) return { list: exact, wide: false };
    const near = pool.filter((l) => areas.includes(l.area));
    return { list: near, wide: true };
  }, [deal, region, beds]);

  const r = res.list.length ? range(res.list) : null;

  return (
    <section className="border-y-[1.5px] border-ink bg-paper py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 md:px-6 lg:grid-cols-[1fr_1fr]">
        <div data-reveal>
          <p className="label">Quick estimate</p>
          <h2 className="mt-4 font-display text-[42px] leading-[0.95] md:text-[64px]">What will moving in cost? <span className="text-stone">Three taps.</span></h2>

          <div className="mt-9 space-y-6">
            <div>
              <p className="mb-2 font-mono text-[12px] tracking-[0.1em]">01 / RENT OR BUY</p>
              <div className="flex flex-wrap gap-2">
                <Tap on={deal === "rent"} onClick={() => setDeal("rent")}>Rent</Tap>
                <Tap on={deal === "sale"} onClick={() => setDeal("sale")}>Buy</Tap>
              </div>
            </div>
            <div>
              <p className="mb-2 font-mono text-[12px] tracking-[0.1em]">02 / WHERE</p>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((x) => <Tap key={x.name} on={region === x.name} onClick={() => setRegion(x.name)}>{x.name}</Tap>)}
              </div>
            </div>
            <div>
              <p className="mb-2 font-mono text-[12px] tracking-[0.1em]">03 / BEDROOMS</p>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4].map((b) => <Tap key={b} on={beds === b} onClick={() => setBeds(b)}>{b === 4 ? "4+" : b}</Tap>)}
              </div>
            </div>
          </div>
        </div>

        <div data-reveal style={{ "--d": "150ms" } as React.CSSProperties} className="receipt-edge min-w-0 bg-ink px-7 pb-12 pt-7 font-mono text-paper md:px-10">
          <p className="text-[12px] tracking-[0.12em] text-paper/60">
            {deal === "rent" ? "MOVE-IN TOTAL, FIRST YEAR" : "ASKING PRICE"} · {region.toUpperCase()} · {beds === 4 ? "4+" : beds} BED
          </p>
          {r ? (
            <>
              <p className="mt-4 font-display text-[48px] font-extrabold leading-none tracking-tight text-gold md:text-[64px]">
                {r.lo === r.hi ? <CountUp value={r.lo} format={short} /> : <><CountUp value={r.lo} format={short} /> – <CountUp value={r.hi} format={short} /></>}
              </p>
              <p className="mt-4 text-[13px] leading-relaxed text-paper/75">
                {res.wide
                  ? `No ${beds === 4 ? "4+" : beds}-bed homes ${deal === "rent" ? "to rent" : "for sale"} here this week. This is every ${deal === "rent" ? "rental" : "sale"} in the ${region} listings instead.`
                  : deal === "rent"
                    ? "Rent, service charge, agency, legal and caution, added up from the homes listed now."
                    : "From the homes for sale listed now. Legal and survey fees come on top."}
              </p>
              <div className="my-6 border-t-[1.5px] border-dashed border-paper/40" />
              <ul className="space-y-2 text-[13px]">
                {res.list.slice(0, 3).map((l) => (
                  <li key={l.slug}>
                    <Link to={`/homes/${l.slug}`} className="flex justify-between gap-4 hover:text-gold">
                      <span className="truncate">{l.title} · {l.area}</span>
                      <span className="shrink-0">{short(totalOf(l))}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] text-paper/50">Based on {res.list.length} listing{res.list.length > 1 ? "s" : ""}.</p>
            </>
          ) : (
            <p className="mt-4 text-[15px]">Nothing {deal === "rent" ? "to rent" : "for sale"} in {region} right now. <Link to="/homes" className="underline">See all homes</Link></p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- 2 + 3. Area check with the area grid ---------- */

function areaFacts(a: Area) {
  const all = listings.filter((l) => l.area === a);
  const rent = rentals.filter((l) => l.area === a);
  return {
    count: all.length,
    rentFrom: rent.length ? Math.min(...rent.map((l) => l.price)) : null,
    moveIn: rent.length ? range(rent) : null,
    saleFrom: all.some((l) => l.deal === "sale") ? Math.min(...all.filter((l) => l.deal === "sale").map((l) => l.price)) : null,
  };
}

export function AreaCheck() {
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<Area | null>("Yaba");
  const input = useRef<HTMLInputElement>(null);
  const match = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return null;
    return AREAS.find((a) => a.toLowerCase().startsWith(s)) ?? AREAS.find((a) => a.toLowerCase().includes(s)) ?? "none";
  }, [q]);
  const area = match === null ? picked : match === "none" ? null : match;
  const f = area ? areaFacts(area) : null;
  const tile = "flex min-h-[78px] flex-col justify-between p-3 text-left transition";

  return (
    <section className="mx-auto mt-24 max-w-7xl px-4 md:px-6">
      <div data-reveal>
        <p className="label">Area check</p>
        <h2 className="mt-3 font-display text-[40px] leading-none md:text-[52px]">Type your area. Get the numbers.</h2>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
        <div data-reveal className="flex flex-col">
          <label className="flex border-[1.5px] border-ink bg-paper">
            <span className="sr-only">Area</span>
            <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Surulere" className="w-full bg-transparent px-4 py-3.5 font-mono text-[15px] outline-none" />
            <span className="grid place-items-center bg-ink px-4 font-mono text-[13px] text-paper">CHECK</span>
          </label>

          <div aria-live="polite" className="mt-4 flex flex-1 flex-col">
            {match === "none" && (
              <p className="border-[1.5px] border-dashed border-ink bg-paper p-5 font-mono text-[14px]">We don't list homes in “{q.trim()}” yet. Pick one of the areas, or see everything in Lagos.</p>
            )}
            {area && f && (
              <div key={area} className="rise flex flex-1 flex-col border-[1.5px] border-dashed border-ink bg-paper p-5 font-mono text-[14px]">
                <p className="text-[12px] tracking-[0.12em] text-stone">{area.toUpperCase()}, LAGOS</p>
                <p className="mt-1 font-display text-[30px] font-extrabold leading-tight tracking-tight">{f.count ? `${f.count} home${f.count === 1 ? "" : "s"} listed` : "None listed yet"}</p>
                <div className="my-3 border-t-[1.5px] border-dashed border-ink" />
                {f.rentFrom !== null && <p className="flex justify-between py-0.5"><span>Rent from</span><span>{short(f.rentFrom)} / yr</span></p>}
                {f.moveIn && <p className="flex justify-between py-0.5"><span>Move-in total</span><span className="bg-gold px-1">{fmtRange(f.moveIn.lo, f.moveIn.hi)}</span></p>}
                {f.saleFrom !== null && <p className="flex justify-between py-0.5"><span>For sale from</span><span>{short(f.saleFrom)}</span></p>}
                {f.count > 0 && (
                  <div className="mt-auto pt-4">
                    <Link to={`/homes?area=${encodeURIComponent(area)}`} className="inline-block bg-clay px-4 py-2 text-[13px] font-bold text-paper hover:bg-clay-ink">SEE HOMES IN {area.toUpperCase()} →</Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="grid auto-rows-fr grid-cols-2 gap-[1.5px] border-[1.5px] border-ink bg-ink sm:grid-cols-3 lg:grid-cols-5">
          {AREAS.map((a) => {
            const x = areaFacts(a);
            const on = area === a;
            return (
              <button key={a} type="button" onClick={() => { setQ(""); setPicked(a); }} aria-pressed={on} className={cx(tile, on ? "bg-gold" : "bg-paper hover:bg-cream")}>
                <span className="text-[14px] font-bold leading-tight">{a}</span>
                <span className="font-mono text-[12px] text-stone">
                  {x.count ? <><b className="text-ink">{x.count}</b> home{x.count === 1 ? "" : "s"}</> : "None yet"}
                  {x.rentFrom !== null && <> · {short(x.rentFrom)}</>}
                </span>
              </button>
            );
          })}
          <button type="button" onClick={() => { setPicked(null); setQ(""); input.current?.focus(); }} className={cx(tile, "bg-cream hover:bg-paper")}>
            <span className="text-[14px] font-bold leading-tight">Another area?</span>
            <span className="font-mono text-[12px] text-stone">Type it in →</span>
          </button>
          <Link to="/homes" className={cx(tile, "col-span-2 bg-ink text-paper hover:bg-clay sm:col-span-1")}>
            <span className="text-[14px] font-bold leading-tight">All of Lagos</span>
            <span className="font-mono text-[12px]">{listings.length} homes →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Small photos that open into pills inside the headline ---------- */

export function Pill({ src, alt, to, d = 0, className = "inline-block" }: { src: string; alt: string; to: string; d?: number; className?: string }) {
  return (
    <Link to={to} aria-label={`See ${alt}`} title={alt} style={{ "--d": `${d}ms` } as React.CSSProperties}
      className={cx("pill-photo group ml-[0.16em] h-[0.78em] overflow-hidden rounded-full border-[3px] border-ink align-[-0.06em] transition hover:-translate-y-1 hover:shadow-[0_6px_0_rgb(var(--ink))] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold", className)}>
      <img src={src} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
    </Link>
  );
}
export { img };
