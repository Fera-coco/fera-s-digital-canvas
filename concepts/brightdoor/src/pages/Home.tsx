import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { img, listings, movingIn, naira, short, AREAS, type Listing } from "../data/listings";
import { ListingCard, cx } from "../components/ui";
import { THEME } from "../theme";
import { AreaCheck, CountUp, Estimator, Pill, Ticker } from "../components/tools";

const RENT_BUDGETS = [1_000_000, 2_000_000, 3_000_000, 6_000_000, 12_000_000, 35_000_000];
const SALE_BUDGETS = [50_000_000, 150_000_000, 300_000_000, 500_000_000];
const signs = THEME === "signs";
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/* ---------------- shared pieces ---------------- */

function SearchBox() {
  const nav = useNavigate();
  const [deal, setDeal] = useState<"rent" | "sale">("rent");
  const [area, setArea] = useState("");
  const [max, setMax] = useState("");
  const [beds, setBeds] = useState("");
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams({ deal });
    if (area) q.set("area", area);
    if (max) q.set("max", max);
    if (beds) q.set("beds", beds);
    nav(`/homes?${q}`);
  };
  const sel = cx("w-full bg-paper px-3.5 py-3 text-[14px] outline-none", signs ? "font-bold uppercase" : "font-mono");
  return (
    <form onSubmit={go} aria-label="Search homes" className={cx("max-w-2xl bg-paper", signs ? "border-4 border-ink" : "border-[1.5px] border-ink")}>
      <div className={cx("flex", signs ? "border-b-4 border-ink" : "border-b-[1.5px] border-dashed border-ink")} role="tablist">
        {(["rent", "sale"] as const).map((x) => (
          <button key={x} type="button" role="tab" aria-selected={deal === x} onClick={() => { setDeal(x); setMax(""); }}
            className={cx("flex-1 py-2.5 text-sm font-bold uppercase tracking-wide transition sm:flex-none sm:px-8", deal === x ? (signs ? "bg-gold text-ink" : "bg-ink text-paper") : "text-ink/60 hover:text-ink", signs ? "font-extrabold" : "font-mono")}>
            {x === "rent" ? "Rent" : "Buy"}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-[1.3fr_1fr_0.8fr_auto]">
        <label className={cx("block", signs ? "border-b-2 border-ink sm:border-b-0 sm:border-r-2" : "border-b border-dashed border-ink/50 sm:border-b-0 sm:border-r")}>
          <span className="sr-only">Area</span>
          <select className={sel} value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">All of Lagos</option>
            {AREAS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
        <label className={cx("block", signs ? "border-b-2 border-ink sm:border-b-0 sm:border-r-2" : "border-b border-dashed border-ink/50 sm:border-b-0 sm:border-r")}>
          <span className="sr-only">Budget</span>
          <select className={sel} value={max} onChange={(e) => setMax(e.target.value)}>
            <option value="">Any budget</option>
            {(deal === "rent" ? RENT_BUDGETS : SALE_BUDGETS).map((b) => <option key={b} value={b}>Up to {short(b)}{deal === "rent" ? " / yr" : ""}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Bedrooms</span>
          <select className={sel} value={beds} onChange={(e) => setBeds(e.target.value)}>
            <option value="">Any beds</option>
            {[1, 2, 3, 4].map((b) => <option key={b} value={b}>{b}+ beds</option>)}
          </select>
        </label>
        <button className={cx("px-6 py-3.5 text-[14px] font-bold uppercase tracking-wide transition", signs ? "bg-ink text-gold hover:bg-clay hover:text-paper" : "bg-clay font-mono text-paper hover:bg-clay-ink")}>Search →</button>
      </div>
    </form>
  );
}

/** A paper receipt of the move-in cost. */
function Receipt({ l, title = "MOVE-IN RECEIPT", className, style, print = 0, hi = null }: { l: Listing; title?: string; className?: string; style?: React.CSSProperties; print?: number; hi?: string | null }) {
  const m = movingIn(l)!;
  const p = (i: number) => (print ? ({ "--d": `${print + i * 160}ms` } as React.CSSProperties) : undefined);
  return (
    <div style={style} className={cx("receipt-edge bg-paper px-6 pb-9 pt-6 font-mono text-[14px] text-ink", className)}>
      <p className="text-center text-[15px] font-bold tracking-[0.1em]">{title}</p>
      <p className="mt-1 text-center text-[12px] text-stone">{l.title} · {l.area}</p>
      <div className="my-3 border-t-[1.5px] border-dashed border-ink" />
      {m.lines.map((x) => (
        <p key={x.key} style={p(m.lines.indexOf(x))} className={cx("-mx-2 flex justify-between px-2 py-[3px] transition-all duration-300", !!print && "print-line", hi === x.key && "translate-x-1 bg-gold font-bold")}><span>{x.label}{x.refundable && "*"}</span><span><CountUp value={x.amount} /></span></p>
      ))}
      <div style={p(m.lines.length)} className={cx("my-3 border-t-[1.5px] border-dashed border-ink", !!print && "print-line")} />
      <p style={p(m.lines.length + 1)} className={cx("flex justify-between text-[19px] font-bold", !!print && "print-line")}><span>TOTAL</span><span><CountUp value={m.total} format={naira} from={print ? 0 : undefined} ms={print ? 1400 : 700} /></span></p>
      <p className="mt-2 text-center text-[11px] text-stone">*refundable when you move out</p>
    </div>
  );
}

/* ---------------- heroes ---------------- */

function HeroReceipt({ example }: { example: Listing }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-12 md:px-6 md:pt-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 style={d(100)} className="rise font-display text-[clamp(2.6rem,12.8vw,3.125rem)] leading-[0.98] md:text-[88px]">
            The <mark className="hl-sweep px-1 text-ink">whole bill,</mark>
            <span className="whitespace-nowrap"> before you</span>{" "}
            <span className="whitespace-nowrap">inspect.<Pill src={img("palmHouse", 400)} alt="5-bed detached house in Ikeja GRA" to="/homes/5-bed-detached-ikeja-gra-sale" d={950} /><Pill src={img("lagosKitchen", 400)} alt="Kitchen in a serviced 3-bed flat in Lekki Phase 1" to="/homes/3-bed-flat-lekki-phase-1" d={1150} className="hidden sm:inline-block" /></span>
          </h1>
          <p style={d(220)} className="rise mt-6 max-w-xl text-[18px] leading-relaxed text-stone">
            Every rental shows the total package: rent, service charge, agency, legal and caution. Every sale shows which title documents we've actually seen.
          </p>
          <div style={d(340)} className="rise mt-8"><SearchBox /></div>
          <div style={d(460)} className="rise mt-5 flex flex-wrap gap-2 font-mono text-[12px]" aria-label="Quick searches">
            {[["UNDER ₦1M / YR", "/homes?deal=rent&max=1000000"], ["UNDER ₦2M", "/homes?deal=rent&max=2000000"], ["3+ BEDS", "/homes?beds=3"], ["VERIFIED ONLY", "/homes?verified=1"]].map(([t, to]) => (
              <Link key={t} to={to} className="border border-ink px-3 py-1.5 hover:bg-gold">{t}</Link>
            ))}
          </div>
        </div>
        <div className="relative mx-auto h-[540px] w-full max-w-[520px]">
          <div style={{ ...d(150), "--r": "3deg" } as React.CSSProperties} className="pop absolute right-0 top-0 w-[68%] border-[10px] border-paper bg-sand shadow-card">
            <img src={img("lagosAerial", 900)} alt="Aerial view of Lagos rooftops" className="aspect-[4/5] w-full object-cover" />
          </div>
          <Receipt l={example} print={900} style={{ ...d(450), "--r": "-3deg" } as React.CSSProperties} className="pop absolute left-1 top-24 w-[300px] sm:w-[340px] shadow-[0_30px_50px_-25px_rgba(0,0,0,.45)]" />
          <span style={{ ...d(2300), "--r": "-12deg" } as React.CSSProperties} className="stamp-slam stamp absolute bottom-4 right-6 bg-paper/70 !text-xl">Papers verified</span>
        </div>
      </div>
    </section>
  );
}

function HeroSigns({ example }: { example: Listing }) {
  return (
    <section className="relative overflow-hidden bg-gold">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-10 md:px-6 md:pt-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="rise inline-block -rotate-2 bg-ink px-3.5 py-2 text-[14px] font-extrabold uppercase tracking-[0.06em] text-gold">Lagos homes · Rent and buy</p>
          <h1 style={d(100)} className="rise mt-6 font-display text-[64px] md:text-[124px]">
            No hidden <span className="inline-block -rotate-[1.5deg] bg-clay px-3 text-paper">wahala.</span> See the full price.
          </h1>
          <p style={d(220)} className="rise mt-6 max-w-xl text-[18px] font-medium leading-relaxed text-ink">
            Every rental shows the total package: rent, service charge, agency, legal and caution. Every sale shows which title documents we've actually seen.
          </p>
          <div style={d(340)} className="rise mt-8"><SearchBox /></div>
          <div style={d(460)} className="rise mt-5 flex flex-wrap gap-2" aria-label="Quick searches">
            {[["Under ₦1m / yr", "/homes?deal=rent&max=1000000", "bg-paper"], ["Under ₦2m", "/homes?deal=rent&max=2000000", "bg-paper"], ["3+ beds", "/homes?beds=3", "bg-[rgb(30_91_216)] text-paper"], ["Verified only", "/homes?verified=1", "bg-clay text-paper"]].map(([t, to, bg]) => (
              <Link key={t} to={to} className={cx("border-[3px] border-ink px-3 py-1.5 text-[13px] font-extrabold uppercase transition hover:-translate-y-0.5", bg)}>{t}</Link>
            ))}
          </div>
        </div>
        <div className="relative mx-auto h-[560px] w-full max-w-[500px]">
          <div style={{ ...d(150), "--r": "3deg" } as React.CSSProperties} className="pop absolute right-0 top-0 w-[86%] border-8 border-ink bg-sand">
            <img src={img("lagosAerial", 900)} alt="Aerial view of Lagos rooftops" className="aspect-[4/5] w-full object-cover" />
          </div>
          {[
            ["Yaba ₦2.5m", "left-0 top-16 bg-paper", 500],
            ["Every fee listed", "left-6 top-44 -rotate-3 bg-[rgb(30_91_216)] text-paper", 700],
            ["Papers verified ✓", "left-0 top-72 rotate-2 bg-clay text-paper", 900],
          ].map(([t, c, ms]) => (
            <span key={t as string} style={d(ms as number)} className={cx("drop arrow-sign absolute border-[3px] border-ink py-2.5 pl-4 pr-10 font-display text-[22px] font-extrabold uppercase [font-stretch:78%]", c as string)}>{t}</span>
          ))}
          <div style={{ ...d(1100), "--r": "4deg" } as React.CSSProperties} className="pop absolute -right-2 bottom-0 bg-ink px-5 py-4 text-gold">
            <p className="text-[13px] font-extrabold uppercase tracking-wide">Move-in total</p>
            <p className="font-display text-[44px] font-extrabold leading-none [font-stretch:78%]">{short(movingIn(example)!.total).toUpperCase()}</p>
            <p className="text-[13px] font-extrabold uppercase tracking-wide">not just {short(example.price)} rent</p>
          </div>
        </div>
      </div>
      <div className="checker h-4" aria-hidden />
    </section>
  );
}

/* ---------------- move-in calculator ---------------- */

function Calculator() {
  const [rent, setRent] = useState(3_000_000);
  const [service, setService] = useState(500_000);
  const [agency, setAgency] = useState(10);
  const [legal, setLegal] = useState(10);
  const [caution, setCaution] = useState(300_000);
  const [inspection, setInspection] = useState(0);
  const l = useMemo<Listing>(() => ({ ...listings.find((x) => x.deal === "rent")!, title: "Your home", area: "Lagos" as Listing["area"], price: rent, serviceCharge: service, agencyPct: agency, legalPct: legal, caution, inspectionFee: inspection }), [rent, service, agency, legal, caution, inspection]);
  const m = movingIn(l)!;
  const extra = m.total - rent;
  const [hi, setHi] = useState<string | null>(null);
  const num = (v: number, set: (n: number) => void, label: string, suffix = "") => (
    <label className="block">
      <span className={cx("text-[12px] font-bold uppercase tracking-[0.1em]", signs ? "" : "font-mono font-normal")}>{label}</span>
      <div className={cx("mt-1 flex items-center bg-paper", signs ? "border-[3px] border-ink" : "border-[1.5px] border-ink")}>
        {!suffix && <span className="pl-3 font-mono text-stone">₦</span>}
        <input inputMode="numeric" className="w-full bg-transparent px-3 py-2.5 font-mono text-[16px] outline-none" value={v.toLocaleString("en-NG")}
          onChange={(e) => set(Number(e.target.value.replace(/\D/g, "")) || 0)} />
        {suffix && <span className="pr-3 font-mono text-stone">{suffix}</span>}
      </div>
    </label>
  );
  return (
    <section className={cx("py-20 md:py-28", signs ? "bg-ink text-paper" : "")}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
        <div data-reveal>
          <p className={cx("label", signs && "!bg-gold !text-ink")}>Move-in calculator</p>
          <h2 className="mt-4 font-display text-[42px] leading-[0.95] md:text-[64px]">{signs ? "₦3m rent is never ₦3m." : "Got a quote already? Check it."}</h2>
          <p className={cx("mt-4 max-w-md text-[17px]", signs ? "text-paper/75" : "text-stone")}>Rent is never just the rent. Type in what an agent quoted you, and we'll add up what you'll really pay to move in.</p>
          <div className={cx("mt-8 grid max-w-lg grid-cols-2 gap-4", signs && "[&_input]:text-ink [&_span]:text-inherit")}>
            <div className="col-span-2">{num(rent, setRent, "Rent per year")}</div>
            {num(service, setService, "Service charge")}
            {num(caution, setCaution, "Caution deposit")}
            {num(agency, setAgency, "Agency fee", "%")}
            {num(legal, setLegal, "Legal fee", "%")}
            <div className="col-span-2">{num(inspection, setInspection, "Inspection fee, if charged")}</div>
          </div>
        </div>
        <div data-reveal style={d(150)} className="mx-auto w-full max-w-md">
          <Receipt l={l} hi={hi} title="YOUR MOVE-IN RECEIPT" className={cx("transition duration-500 hover:-translate-y-1.5 hover:-rotate-1", signs ? "shadow-[10px_10px_0_rgb(var(--gold))]" : "shadow-[0_30px_50px_-25px_rgba(0,0,0,.45)] hover:shadow-[0_40px_60px_-25px_rgba(0,0,0,.5)]")} />
          <p className={cx("mt-6 text-center text-[17px] font-bold", signs ? "text-gold" : "")}>
            That's <span className={cx("px-1", signs ? "bg-clay text-paper" : "bg-gold")}><CountUp value={extra} format={naira} /></span> on top of the rent.
          </p>
          <div className="mt-3 flex h-3.5 w-full overflow-hidden rounded-full bg-sand" onMouseLeave={() => setHi(null)}>
            {m.lines.map((x) => (
              <span key={x.key} onMouseEnter={() => setHi(x.key)}
                className={cx("h-full transition-[opacity,width] duration-300", x.color, x.refundable && "bg-[repeating-linear-gradient(135deg,rgb(var(--lagoon))_0_4px,rgb(var(--paper))_4px_8px)]", hi && hi !== x.key && "opacity-30")}
                style={{ width: `${(x.amount / m.total) * 100}%` }} />
            ))}
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5" aria-label="What the colours mean">
            {m.lines.map((x) => (
              <li key={x.key}>
                <button type="button" onMouseEnter={() => setHi(x.key)} onMouseLeave={() => setHi(null)} onFocus={() => setHi(x.key)} onBlur={() => setHi(null)}
                  className={cx("flex w-full items-center gap-2 rounded px-1 py-0.5 text-left font-mono text-[12px] transition", hi === x.key && "bg-paper")}>
                  <span className={cx("h-3 w-3 shrink-0 rounded-full border border-ink/30", x.color, x.refundable && "bg-[repeating-linear-gradient(135deg,rgb(var(--lagoon))_0_2px,rgb(var(--paper))_2px_4px)]")} />
                  <span className="truncate">{x.label.replace(/ \(.*\)/, "")}</span>
                  <span className="ml-auto text-stone">{Math.round((x.amount / m.total) * 100)}%</span>
                </button>
              </li>
            ))}
          </ul>
          {(agency > 10 || legal > 10) && (
            <p className="mt-4 border-l-4 border-clay bg-paper px-4 py-3 text-[14px] text-ink">
              {agency > 10 && legal > 10 ? "Agency and legal fees are" : agency > 10 ? "The agency fee is" : "The legal fee is"} above 10% of the rent. Lagos State says agents and landlords shouldn't charge more than 10% for each, and you can report it to LASRERA.
            </p>
          )}
        </div>
      </div>
      <FeeGuide />
    </section>
  );
}


/* ---------------- how the calculator works + Lagos fee rules ---------------- */

const SOURCES = {
  nairametrics: { label: "Nairametrics, May 2025", url: "https://nairametrics.com/2025/05/15/lagos-govt-warns-against-rent-exploitation-reaffirms-10-limit-in-tenancy-fees/" },
  legit: { label: "Legit.ng, on LASRERA's position", url: "https://www.legit.ng/business-economy/economy/1655139-lagos-state-urges-tenants-report-agents-landlords-exploitation" },
  npcInspection: { label: "Nigeria Property Centre, Oct 2026", url: "https://nigeriapropertycentre.com/glossary/inspection-fee" },
  npcAgency: { label: "Nigeria Property Centre, Oct 2026", url: "https://nigeriapropertycentre.com/glossary/agency-fee" },
  cautionIllegal: { label: "Legit.ng, Lagos State statement", url: "https://www.legit.ng/business-economy/industry/1651202-lagos-state-declares-caution-fee-inspection-cost-illegal-advocate-rent-reduction" },
};
type Src = keyof typeof SOURCES;

const STEPS: [string, string][] = [
  ["Rent (1 year)", "The yearly rent the landlord is asking for. Most Lagos landlords want at least one year paid upfront."],
  ["Service charge", "A yearly amount for shared things like estate security, cleaning, power and water. Not every building has one."],
  ["Agency fee", "A percentage of one year's rent, paid once to the agent who found you the home."],
  ["Legal fee", "A percentage of one year's rent, paid once for drawing up the tenancy agreement."],
  ["Caution deposit", "Money held against damage. You should get it back when you move out if the home is in good condition."],
  ["Inspection fee", "Only if an agent charged you to view the home. Leave it at ₦0 if you didn't pay one."],
];

const RULES: { fee: string; rule: string; src: Src[] }[] = [
  { fee: "Agency fee", rule: "Lagos State and LASRERA (the Lagos real estate regulator) say agents can charge at most 10% of one year's rent.", src: ["legit"] },
  { fee: "Legal / agreement fee", rule: "The state says asking for more than 10% of the yearly rent for the tenancy agreement breaks its rules.", src: ["nairametrics"] },
  { fee: "Inspection fee", rule: "Many agents still charge one, but Lagos State officials have called it an illegal charge.", src: ["npcInspection", "cautionIllegal"] },
  { fee: "Caution fee", rule: "Lagos State has also listed caution fees among charges it calls unlawful. Where a landlord still asks for a deposit, get in writing that it is refundable.", src: ["cautionIllegal"] },
  { fee: "Coming soon?", rule: "A new Lagos tenancy bill would cut the agent's cap to 5%. It is still before the House of Assembly, so it is not law yet.", src: ["npcAgency"] },
];

function FeeGuide() {
  return (
    <div className="mx-auto mt-16 grid max-w-7xl items-start gap-6 px-4 md:px-6 lg:grid-cols-2">
      <div data-reveal className="border-[1.5px] border-ink bg-paper p-6 md:p-8">
        <p className="label">How the calculator works</p>
        <p className="mt-4 text-[16px] leading-relaxed text-stone">
          It adds up everything you pay before you get the keys. Fees shown as % are worked out from one year's rent, so a 10% agency fee on ₦3,000,000 rent is ₦300,000.
        </p>
        <dl className="mt-6 divide-y divide-dashed divide-ink/40 border-y-[1.5px] border-dashed border-ink font-mono text-[14px]">
          {STEPS.map(([t, d]) => (
            <div key={t} className="grid gap-1 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
              <dt className="font-bold">{t}</dt>
              <dd className="font-sans text-[15px] leading-relaxed text-stone">{d}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-[15px] leading-relaxed">
          <b>Total</b> is all of these added together. <b>“On top of the rent”</b> is the total minus the rent, so you can see what the extras cost you. The coloured bar shows each fee's share, with the refundable deposit striped.
        </p>
      </div>

      <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="bg-ink p-6 text-paper md:p-8">
        <p className="font-mono text-[13px] tracking-[0.1em] text-gold">WHAT LAGOS RULES SAY</p>
        <ul className="mt-5 space-y-5">
          {RULES.map((r) => (
            <li key={r.fee} className="border-b border-dashed border-paper/25 pb-5 last:border-0 last:pb-0">
              <p className="font-display text-[20px] font-extrabold">{r.fee}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-paper/80">{r.rule}</p>
              <p className="mt-2 font-mono text-[12px] text-paper/55">
                Source:{" "}
                {r.src.map((s, i) => (
                  <span key={s}>{i > 0 && " · "}<a href={SOURCES[s].url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-gold">{SOURCES[s].label}</a></span>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 border-t-[1.5px] border-paper/30 pt-4 text-[13px] text-paper/60">
          Last checked December 2026. This is a summary, not legal advice. To report an agent or landlord, contact LASRERA, the Lagos State Real Estate Regulatory Authority.
        </p>
      </div>
    </div>
  );
}

/* ---------------- page ---------------- */

export default function Home() {
  const example = listings[0];

  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main>
      {signs ? <HeroSigns example={example} /> : <HeroReceipt example={example} />}

      <Ticker />

      <Estimator />

      <Calculator />

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 pt-20 md:px-6">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label">New this week</p>
            <h2 className="mt-3 font-display text-[40px] leading-none md:text-[56px]">Fresh listings</h2>
          </div>
          <Link to="/homes" className={cx("text-sm font-bold uppercase tracking-wide underline decoration-2 underline-offset-4", signs ? "decoration-clay" : "font-mono decoration-gold")}>See all {listings.length} homes →</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...listings].sort((a, b) => a.listedDaysAgo - b.listedDaysAgo).slice(0, 3).map((l, i) => (
            <div key={l.slug} data-reveal style={d(i * 120)}><ListingCard l={l} /></div>
          ))}
        </div>
      </section>

      <AreaCheck />

      {/* Buying */}
      <section className="mx-auto mt-24 max-w-7xl px-4 md:px-6">
        <div data-reveal className={cx("grid gap-0 overflow-hidden lg:grid-cols-2", signs ? "border-4 border-ink bg-ink text-paper" : "border-[1.5px] border-ink bg-paper")}>
          <div className="p-8 md:p-12">
            <p className={cx("label", signs && "!bg-gold !text-ink")}>Buying in Lagos?</p>
            <h2 className="mt-4 font-display text-[36px] leading-[0.95] md:text-[50px]">We show you the papers, not just the pictures.</h2>
            <p className={cx("mt-4", signs ? "text-paper/75" : "text-stone")}>
              Every home for sale lists its title documents and their status: seen and searched, in progress, or not provided. So you know what your lawyer needs to check before you pay a kobo.
            </p>
            <ul className="mt-7 space-y-3">
              {["Certificate of Occupancy", "Survey plan", "Governor's Consent", "Building approval"].map((doc, i) => (
                <li key={doc} className={cx("flex items-center justify-between gap-4 pb-3", signs ? "border-b-2 border-paper/20" : "border-b border-dashed border-ink/40 font-mono text-[14px]")}>
                  <span className="font-semibold">{doc}</span>
                  <span style={{ "--r": `${i % 2 ? 3 : -4}deg`, "--d": `${300 + i * 250}ms` } as React.CSSProperties} className={cx("stamp stamp-in !px-2 !py-0.5 !text-[11px]", signs && "!border-gold !text-gold")}>Checked</span>
                </li>
              ))}
            </ul>
            <Link to="/homes?deal=sale" className={cx("btn mt-9", signs ? "bg-gold text-ink hover:bg-paper" : "bg-ink text-paper hover:bg-clay")}>See homes for sale</Link>
          </div>
          <img src={img("whiteHouse", 1200)} alt="A white two-storey house with a black roof and a green lawn" className="h-72 w-full object-cover lg:h-full" />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto mt-24 max-w-7xl px-4 md:px-6">
        <div data-reveal>
          <p className="label">How it works</p>
          <h2 className="mt-3 font-display text-[40px] leading-none md:text-[52px]">From scrolling to keys, without the runaround.</h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["Pick a slot", "Choose a day and time for an inspection straight from the listing."],
            ["Meet the agent", "You get a WhatsApp confirmation with the agent's name and the exact address the day before."],
            ["Pay the right people", "We share the landlord's account details in writing and never ask for cash on site."],
          ].map(([t, desc], i) => (
            <li key={t} data-reveal style={d(i * 130)} className={cx("relative p-7", signs ? "border-4 border-ink bg-paper shadow-pop" : "receipt-edge bg-paper pb-10")}>
              {signs ? (
                <span className="arrow-sign inline-block bg-gold py-1 pl-3 pr-8 font-display text-2xl font-extrabold uppercase [font-stretch:78%]">Step {i + 1}</span>
              ) : (
                <span className="font-mono text-[13px] tracking-[0.12em] text-stone">NO. 00{i + 1}</span>
              )}
              <h3 className={cx("mt-4 font-display text-2xl font-extrabold tracking-tight", signs && "uppercase [font-stretch:80%]")}>{t}</h3>
              <p className="mt-2 text-stone">{desc}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
