import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/use-exhibition";
import { useCurrency } from "@/hooks/use-currency";
import { PAGES } from "@/content/seo";
import { isLiveSoon, site } from "@/content/site";
import { money, whatsapp } from "@/content/pricing";
import { buildTypes, HOME_FAQ, homeWork, type BuildType } from "@/content/home";
import { t } from "@/lib/i18n";
import "@/styles/home.css";

/*
  The home page: who the studio builds for, what it builds and what it costs,
  the work, how it works, questions, and a quote form that opens WhatsApp.
  The playful exhibition lives on at /gallery.
*/

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const Icon = ({ name }: { name: BuildType["icon"] | "chat" | "check" | "arrow" | "left" | "plus" | "mail" | "pin" }) => {
  const p: Record<string, ReactNode> = {
    page: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 14h8" /></>,
    person: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
    shop: <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M8 15h3" /></>,
    bag: <><path d="M5 7h14l-1.5 12h-11z" /><path d="M9 7a3 3 0 0 1 6 0" /></>,
    house: <><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M10 21v-6h4v6" /></>,
    rocket: <><path d="M12 3c3 2 5 5.5 5 9l-2.5 3h-5L7 12c0-3.5 2-7 5-9z" /><circle cx="12" cy="10" r="1.6" /><path d="M9.5 18l-1.5 3M14.5 18l1.5 3" /></>,
    party: <><path d="M4 20l4-12 8 8z" /><path d="M14 4l1 2M19 6l-2 1M20 11l-2-.5M11 3l.5 2" /></>,
    grid: <><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>,
    chat: <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />,
    check: <path d="M5 12l5 5L20 7" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    left: <path d="M19 12H5M11 6l-6 6 6 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
    pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {p[name]}
    </svg>
  );
};

const MARQUEE = ["Wig stores", "Bakeries", "Real estate", "Cleaning companies", "Startups", "Fashion brands", "Creators", "Events", "Salons"];
const NEEDS = ["Online store", "Booking website", "Business website", "Real estate", "Landing page", "Portfolio", "Event", "Not sure"];
const BUDGETS = ["₦300k to ₦600k", "Under ₦300k", "₦600k and above", "Not sure yet"];

const askLink = (b: BuildType) => whatsapp(`Hi Fera, I'm interested in a ${b.name.toLowerCase()}.`);

/* Counts up once it scrolls into view. */
const Count = ({ n, suffix = "" }: { n: number; suffix?: string }) => {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(n);
  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion-ok")) return;
    setV(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let t0 = 0;
        const step = (ts: number) => {
          t0 ||= ts;
          const p = Math.min((ts - t0) / 1200, 1);
          setV(Math.round(n * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [n]);
  return (
    <b ref={ref}>
      {v}
      {suffix}
    </b>
  );
};

const HomePage = () => {
  usePageMeta(PAGES.home);
  const [currency, chooseCurrency] = useCurrency();
  const [filter, setFilter] = useState<"all" | "client" | "concept">("all");
  const [needs, setNeeds] = useState<string[]>(["Online store"]);
  const rail = useRef<HTMLDivElement>(null);
  const [soon, setSoon] = useState(false);

  const from = (b: BuildType) => (b.ngn && b.xof ? money(currency === "NGN" ? b.ngn : b.xof, currency) : null);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Hi Fera, I'd like a quote.`,
      `Name: ${f.get("name") || "-"}`,
      `Business: ${f.get("business") || "-"}`,
      `I need: ${needs.join(", ") || "-"}`,
      `Budget: ${f.get("budget") || "-"}`,
      `My WhatsApp: ${f.get("phone") || "-"}`,
      `${f.get("message") || ""}`,
    ];
    window.open(whatsapp(lines.join("\n").trim()), "_blank", "noopener");
  };

  return (
    <main id="main" className="hp">
      {/* Hero */}
      <header className="hp-hero hp-x">
        <div>
          <span className="hp-eyebrow hp-fade" style={d(50)}>
            <span className="hp-dot" />
            {t("Web design studio · Cotonou to everywhere")}
          </span>
          <h1 className="hp-h1">
            <span className="hp-w" style={d(100)}>{t("A website")}</span> <span className="hp-w" style={d(200)}>{t("for")}</span>{" "}
            <span className="hp-w" style={d(300)}><i>{t("everything")}</i></span> <span className="hp-w" style={d(400)}>{t("you want")}</span>{" "}
            <span className="hp-w" style={d(500)}>{t("to build.")}</span>
          </h1>
          <p className="hp-lead hp-fade" style={d(650)}>
            {t("Online stores, booking sites, real estate listings and startup pages for businesses in Nigeria, Benin and beyond. Your customers")}{" "}
            <b>{t("see your prices, book or buy any time")}</b>
            {t(", and you wake up to orders.")}
          </p>
          <div className="hp-ctas hp-fade" style={d(800)}>
            <a className="hp-btn dark" href={whatsapp("Hi Fera, I'd like a quote for a website.")} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" />
              {t("Get a quote on WhatsApp")}
            </a>
            <a className="hp-btn line" href="#work">{t("See our work")}</a>
          </div>
          <div className="hp-trust hp-fade" style={d(950)}>
            {["English and French", "Naira, CFA or US dollars", "See it before you pay in full"].map((x) => (
              <span key={x}><Icon name="check" />{t(x)}</span>
            ))}
          </div>
          <p className="hp-gal hp-fade" style={d(1100)}>
            {t("Here for the fun part?")} <Link to="/gallery">{t("Walk through the Gallery")}</Link>
          </p>
        </div>
        <div className="hp-phones hp-fade" style={d(400)} aria-hidden>
          <div className="hp-ph a"><img src="/storefronts/brightdoor-phone.webp" alt="" /></div>
          <div className="hp-ph b"><img src="/storefronts/99j-luxe.webp" alt="" /></div>
          <div className="hp-ph c"><img src="/storefronts/alert-ng-concept.webp" alt="" /></div>
          <div className="hp-chip" style={{ left: 0, top: 40 }}><i />{t("Real estate")}</div>
          <div className="hp-chip dark" style={{ left: "41%", top: -6, animationDelay: "1s" }}><i />{t("Online store")}</div>
          <div className="hp-chip" style={{ right: 0, top: 60, animationDelay: "2s" }}><i />{t("Startup")}</div>
          <div className="hp-chip" style={{ right: "4%", bottom: 10, animationDelay: ".5s" }}><i />{t("New order")} · ₦185,000</div>
        </div>
      </header>

      <div className="hp-marquee" aria-hidden>
        <div className="hp-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => <span key={i}>{t(m)}</span>)}
        </div>
      </div>

      {/* Before / after / bridge */}
      <section className="hp-sec hp-mist hp-x">
        <div className="hp-head" data-reveal>
          <h2>{t("From your DMs to")} <i>{t("one link")}</i></h2>
          <p>{t("Most businesses sell through Instagram and WhatsApp. A website doesn't replace them. It does the explaining, so every chat starts closer to a sale.")}</p>
        </div>
        <div className="hp-bab">
          <div className="hp-bcard" data-reveal>
            <span className="lab">{t("Before")}</span>
            <h3>{t("Every sale starts with \"price please?\"")}</h3>
            <p>{t("Customers find you on Instagram, then wait in your DMs for prices, photos and your account number. Some buy elsewhere before the reply comes.")}</p>
            <div className="msgs" aria-label={t("A customer's chat")}>
              <span className="when">{t("Yesterday")} 11:42 PM</span>
              <span className="bub">{t("Hi, I saw the bone straight on your page. Price please?")}</span>
              <span className="when">{t("Today")} 9:15 AM</span>
              <span className="bub r">{t("Good morning! It's ₦85,000, and we deliver anywhere in Lagos")}</span>
              <span className="bub r">{t("Are you still interested?")}</span>
              <span className="status">{t("Seen")} 9:16 AM</span>
            </div>
          </div>
          <div className="hp-bcard after" data-reveal style={d(120)}>
            <span className="lab">{t("After")}</span>
            <h3>{t("They see, pick and pay on their own")}</h3>
            <p>{t("One link with every product, every price and a checkout. Orders come in at 11pm while you sleep, and you just confirm and deliver.")}</p>
            <div className="order"><span>{t("New order")} · Bone straight 20"</span><b>{t("Paid")}</b></div>
          </div>
          <div className="hp-bcard bridge" data-reveal style={d(240)}>
            <span className="lab">{t("The bridge")}</span>
            <h3>{t("Fera's Studio builds that link")}</h3>
            <p>{t("Designed around how you already sell, in English and French, with prices in naira, CFA or US dollars. You see it before you pay in full.")}</p>
            <a className="hp-btn dark" href="#quote">{t("Start with a quote")}</a>
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="hp-sec hp-x" id="build">
        <div className="hp-head" data-reveal>
          <h2>{t("What we")} <i>{t("build")}</i></h2>
          <p>{t("Every website is different, so every price starts somewhere and grows with what you need. Pick the closest one and ask us about it.")}</p>
        </div>
        <div className="hp-cur" role="group" aria-label={t("Show prices in")}>
          {(
            [
              ["NGN", "₦ Naira"],
              ["XOF", "CFA franc"],
            ] as const
          ).map(([c, label]) => (
            <button key={c} type="button" aria-pressed={currency === c} className={currency === c ? "on" : ""} onClick={() => chooseCurrency(c)}>
              {t(label)}
            </button>
          ))}
        </div>
        <div className="hp-grid">
          {buildTypes.map((b, i) => (
            <div key={b.id} className={`hp-card ${b.tone ?? "plain"}`} data-reveal style={d((i % 3) * 80)}>
              <div className="ic"><Icon name={b.icon} /></div>
              <h3>{t(b.name)}</h3>
              <p>
                {t(b.blurb)}
                {b.like && <> <span className="eg">{t("Like")} {t(b.like)}.</span></>}
              </p>
              <div className="row">
                <div className="price">
                  {from(b) ? <>{t("from")}<b>{from(b)}</b></> : <>{t("Price")}<b>{t("On quote")}</b></>}
                </div>
                <a className="ask" href={askLink(b)} target="_blank" rel="noopener noreferrer">
                  {b.id === "custom" ? t("Tell us the idea") : t("Ask about this")}
                  <Icon name="arrow" />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="hp-help" data-reveal>
          <p>{t("Not sure which one you need?")} <span>{t("Tell us what you sell and we'll point you to the right one.")}</span></p>
          <a className="hp-btn pink" href="#quote">{t("Help me choose")}</a>
        </div>
        <p className="hp-note" data-reveal>
          {t("Outside Nigeria and Benin? We quote in US dollars.")} <Link to="/studio">{t("See the full price list")}</Link>
        </p>
      </section>

      {/* Work */}
      <section className="hp-sec hp-work hp-x" id="work">
        <div className="hp-head" data-reveal>
          <h2>{t("Work we're")} <i>{t("proud of")}</i></h2>
          <p>{t("Live websites for real businesses, plus concept stores we design to show what's possible for your industry.")}</p>
        </div>
        <div className="hp-railbar" data-reveal>
          <div className="hp-filters" role="group" aria-label={t("Filter the work")}>
            {(["all", "client", "concept"] as const).map((f) => (
              <button key={f} type="button" className={filter === f ? "on" : ""} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {t(f === "all" ? "All" : f === "client" ? "Clients" : "Concepts")}
              </button>
            ))}
          </div>
          <div className="hp-arrows">
            <button type="button" aria-label={t("Previous")} onClick={() => rail.current?.scrollBy({ left: -300, behavior: "smooth" })}><Icon name="left" /></button>
            <button type="button" aria-label={t("Next")} onClick={() => rail.current?.scrollBy({ left: 300, behavior: "smooth" })}><Icon name="arrow" /></button>
          </div>
        </div>
        <div className="hp-rail" ref={rail} data-reveal>
          {homeWork.filter((w) => filter === "all" || w.type === filter).map((w) => {
            const body = (soonNow: boolean) => (
              <>
                <div className="shot">
                  <img src={w.image} alt={`${w.name}, ${t(w.kind)}`} loading="lazy" />
                  {isLiveSoon(w.href) && <span className={soonNow ? "soon on" : "soon"}>{t("Live soon")}</span>}
                </div>
                <b>{w.name}</b>
                <div className="meta">{t(w.kind)}<span className={w.type === "concept" ? "tag cn" : "tag"}>{t(isLiveSoon(w.href) ? "Live soon" : w.label)}</span></div>
              </>
            );
            return isLiveSoon(w.href) ? (
              <button key={w.name} type="button" className="hp-wc" onClick={() => { setSoon(true); window.setTimeout(() => setSoon(false), 2600); }} aria-label={`${w.name}: ${t("Live soon")}`}>
                {body(soon)}
              </button>
            ) : (
              <a key={w.name} className="hp-wc" href={w.href} target="_blank" rel="noopener noreferrer">
                {body(false)}
              </a>
            );
          })}
        </div>
        <div className="hp-nums">
          <div data-reveal><Count n={5} /><span>{t("websites built through Open Call 2026")}</span></div>
          <div data-reveal style={d(100)}><Count n={30} suffix="+" /><span>{t("demo stores designed for different industries")}</span></div>
          <div data-reveal style={d(200)}><b>2</b><span>{t("languages on every site, English and French")}</span></div>
          <div data-reveal style={d(300)}><Count n={30} /><span>{t("days of free fixes after launch")}</span></div>
        </div>
      </section>

      {/* How it works */}
      <section className="hp-sec hp-x">
        <div className="hp-head" data-reveal>
          <h2>{t("How it")} <i>{t("works")}</i></h2>
          <p>{t("No long forms and no tech talk. It starts with a WhatsApp message.")}</p>
        </div>
        <div className="hp-steps">
          {[
            ["Tell us what you need", "What you sell, who buys from you, and what the website should do for you."],
            ["Get your quote", "An exact price and a timeline within 24 hours, based on what you actually need."],
            ["See it first", "Pay 50% to start. You see the design and ask for changes before anything goes live."],
            ["Launch", "Pay the balance, we launch on your own domain, and fix any of our mistakes free for 30 days."],
          ].map(([h, p], i) => (
            <div key={h} className="hp-step" data-reveal style={d(i * 100)}>
              <div className="n">0{i + 1}</div>
              <h4>{t(h)}</h4>
              <p>{t(p)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="hp-sec hp-mist hp-x">
        <div className="hp-head" data-reveal>
          <h2>{t("Before you")} <i>{t("ask")}</i></h2>
          <p>{t("The questions business owners send us most.")}</p>
        </div>
        <div className="hp-qa">
          {HOME_FAQ.map((f) => (
            <div key={f.q} className="hp-q" data-reveal>
              <h3>{t(f.q)}<Icon name="plus" /></h3>
              <p>{t(f.a)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery teaser */}
      <div className="hp-teaser" data-reveal>
        <div>
          <h2>{t("Prefer to")} <i>{t("wander?")}</i></h2>
          <p>{t("The Gallery is where the fun lives. Walk through every website we've made as an exhibition, one room at a time.")}</p>
          <Link className="hp-btn pink" to="/gallery">{t("Enter the Gallery")}</Link>
        </div>
        <div className="hp-frames" aria-hidden>
          <div className="hp-frame f1"><img src="/storefronts/sugarcoat-slice.webp" alt="" loading="lazy" /></div>
          <div className="hp-frame f2"><img src="/storefronts/99j-luxe.webp" alt="" loading="lazy" /></div>
          <div className="hp-frame f3"><img src="/storefronts/main-character-red.webp" alt="" loading="lazy" /></div>
        </div>
      </div>

      {/* Quote form */}
      <section className="hp-sec hp-x" id="quote">
        <div className="hp-contact">
          <div data-reveal>
            <span className="hp-eyebrow"><span className="hp-dot" />{t("Quotes within 24 hours")}</span>
            <h2>{t("Tell us what you're")} <i>{t("building.")}</i></h2>
            <p className="sub">{t("Fill this in, or message us on WhatsApp. We'll reply with an exact price and what's included, in English or French.")}</p>
            <a className="hp-btn dark" href={whatsapp("Hi Fera, I'd like a quote for a website.")} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" />WhatsApp {site.phoneDisplay}
            </a>
            <div className="hp-direct">
              <a href={`mailto:${site.email}`}><span className="ic"><Icon name="mail" /></span>{site.email}</a>
              <span><span className="ic"><Icon name="pin" /></span>{t("Cotonou, Benin · Working worldwide")}</span>
            </div>
          </div>
          <form className="hp-form" onSubmit={send} data-reveal style={d(120)}>
            <label>{t("Your name")}<input name="name" placeholder="Amina Bello" autoComplete="name" /></label>
            <label>{t("Business name")}<input name="business" placeholder="Hairs by Amina" /></label>
            <fieldset className="full">
              <legend>{t("What do you need?")}</legend>
              <div className="chips">
                {NEEDS.map((n) => {
                  const on = needs.includes(n);
                  return (
                    <button key={n} type="button" className={on ? "on" : ""} aria-pressed={on} onClick={() => setNeeds((xs) => (on ? xs.filter((x) => x !== n) : [...xs, n]))}>
                      {t(n)}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <label>{t("Budget")}<select name="budget">{BUDGETS.map((b) => <option key={b}>{t(b)}</option>)}</select></label>
            <label>{t("WhatsApp number")}<input name="phone" inputMode="tel" placeholder="+234 801 234 5678" autoComplete="tel" /></label>
            <label className="full">{t("Tell us a little more")}<textarea name="message" placeholder={t("I sell wigs on Instagram and want customers to order and pay without DMs...")} /></label>
            <button className="hp-btn pink" type="submit">{t("Send and get my quote")}<Icon name="arrow" /></button>
            <p className="small">{t("This opens WhatsApp with your answers filled in. We reply within 24 hours.")}</p>
          </form>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
