import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import NextRoom from "@/components/exhibition/NextRoom";
import { usePageMeta } from "@/hooks/use-exhibition";
import { PAGES } from "@/content/seo";
import { storefronts, type Storefront } from "@/content/storefronts";
import { isLiveSoon, WHATSAPP_NUMBER } from "@/content/site";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/*
  Business websites: a moving wall of screens, one row of laptops and one row of phones, with every business site the studio has built.
  Each screenshot opens the live site. Two rows drift in opposite directions, pause on hover, focus or touch, and loop when scrolled;
  with reduced motion the rows sit still and scroll sideways instead.
*/

const waLink = () =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("Hi Fera, I saw the websites you built. I'd like a website for my business."))}`;

const OpenPill = ({ soon }: { soon: boolean }) => (
  <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-full bg-cream/95 py-1.5 pl-3 pr-1.5 text-[0.72rem] font-medium text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
    {soon ? t("Live soon") : t("Open the site")}
    <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-coral text-xs">
      →
    </span>
  </span>
);

const Laptop = ({ s, copy }: { s: Storefront; copy: boolean }) => (
  <span className="block transition-transform duration-500 ease-gallery group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
    <span className="relative mx-[5.5%] block overflow-hidden rounded-t-[0.9rem] border-[7px] border-b-[9px] border-ink bg-ink sm:rounded-t-[1.1rem] sm:border-[9px] sm:border-b-[11px]">
      <img
        src={`/storefronts/laptop/${s.slug}.webp`}
        alt={copy ? "" : t(`${s.name} on a laptop: ${s.kind}`)}
        width={1120}
        height={700}
        loading="lazy"
        className="block aspect-[1120/700] w-full object-cover object-top"
      />
      <span className="max-sm:hidden">
        <OpenPill soon={isLiveSoon(s.href)} />
      </span>
    </span>
    <span aria-hidden className="relative block h-3 rounded-b-[0.9rem] bg-gradient-to-b from-[#d9d7d4] to-[#a9a6a2] shadow-[0_22px_34px_-16px_rgba(40,38,36,.6)] sm:h-4">
      <span className="absolute left-1/2 top-0 h-1 w-[16%] -translate-x-1/2 rounded-b-md bg-[#8f8c88] sm:h-1.5" />
    </span>
  </span>
);

const Shot = ({ s, copy = false, laptop = false }: { s: Storefront; copy?: boolean; laptop?: boolean }) => {
  const soon = isLiveSoon(s.href);
  return (
  <li className="shrink-0" aria-hidden={copy || undefined}>
    <a
      href={soon ? undefined : s.href}
      role={soon ? "link" : undefined}
      aria-disabled={soon || undefined}
      target={s.external && !soon ? "_blank" : undefined}
      rel={s.external && !soon ? "noopener" : undefined}
      tabIndex={copy ? -1 : undefined}
      className={cn("group block", laptop ? "w-[19.5rem] sm:w-[30rem] lg:w-[38rem]" : "w-[11.5rem] sm:w-[14.5rem] lg:w-[16rem]")}
    >
      {laptop ? (
        <Laptop s={s} copy={copy} />
      ) : (
      <span className="relative block overflow-hidden rounded-[1.6rem] border-[5px] border-ink bg-ink shadow-[0_18px_40px_-18px_rgba(40,38,36,.55)] transition-transform duration-500 ease-gallery group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
        <img
          src={s.image}
          alt={copy ? "" : t(`${s.name} on a phone: ${s.kind}`)}
          width={540}
          height={1169}
          loading="lazy"
          className="block aspect-[540/1169] w-full object-cover object-top"
        />
        <OpenPill soon={soon} />
      </span>
      )}
      <span className={cn("mt-3 block font-serif text-xl leading-tight", laptop ? "px-[5.5%]" : "px-1")}>{s.name}</span>
      <span className={cn("block text-sm text-stone", laptop ? "px-[5.5%]" : "px-1")}>{t(s.kind)}</span>
    </a>
  </li>
  );
};

/* Each row is a real horizontal scroller holding the list twice. It drifts on its own and wraps
   back to the start when it reaches the copy, so swiping or scrolling never runs into empty space. */
const Row = ({ items, reverse = false, laptop = false, label }: { items: Storefront[]; reverse?: boolean; laptop?: boolean; label: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let paused = false;
    let raf = 0;
    let last = performance.now();
    let pos = 0;
    const half = () => el.scrollWidth / 2;
    const wrap = () => {
      const h = half();
      if (!h) return;
      if (el.scrollLeft >= h) el.scrollLeft -= h;
      else if (el.scrollLeft <= 0) el.scrollLeft += h;
    };
    // The phones start halfway along the list, so the two rows open on different sites.
    const start = () => {
      if (reverse) el.scrollLeft = half() / 2;
      pos = el.scrollLeft;
    };
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (!paused && !still) {
        pos += (reverse ? -1 : 1) * dt * 0.035;
        const h = half();
        if (h) {
          if (pos >= h) pos -= h;
          if (pos <= 0) pos += h;
        }
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    const pause = () => (paused = true);
    const resume = () => {
      paused = false;
      pos = el.scrollLeft;
      last = performance.now();
    };
    const onScroll = () => {
      wrap();
      if (paused) pos = el.scrollLeft;
    };
    let touchTimer = 0;
    const onTouch = () => {
      pause();
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(resume, 2500);
    };
    start();
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resume);
    el.addEventListener("touchstart", onTouch, { passive: true });
    el.addEventListener("wheel", onTouch, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(touchTimer);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resume);
      el.removeEventListener("touchstart", onTouch);
      el.removeEventListener("wheel", onTouch);
    };
  }, [reverse]);
  return (
    <div ref={ref} className="sf-row relative overflow-x-auto overflow-y-visible py-4 [scrollbar-width:none]" role="region" aria-label={label}>
      <ul className="flex w-max gap-5 pr-5 sm:gap-8 sm:pr-8">
        {items.map((s) => (
          <Shot key={s.slug} s={s} laptop={laptop} />
        ))}
        {items.map((s) => (
          <Shot key={`${s.slug}-copy`} s={s} laptop={laptop} copy />
        ))}
      </ul>
    </div>
  );
};

const StorefrontsPage = () => {
  usePageMeta(PAGES.websites);
  return (
    <main id="main" className="flex min-h-[100svh] flex-col pt-[var(--header-h)]">
      <section className="gallery-x pb-8 pt-12 md:pb-10 md:pt-14">
        <p className="label flex items-center gap-2 text-stone" data-reveal>
          <span className="inline-block h-2 w-2 rounded-full bg-coral" aria-hidden />
          {t("For business owners")}
        </p>
        <div className="mt-5 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
          <h1 className="display text-[clamp(3.2rem,9vw,6.75rem)]" data-reveal>
            {t("Websites that")} <em className="text-coral-ink">{t("bring in orders.")}</em>
          </h1>
          <div data-reveal>
            <p className="max-w-md text-lg leading-relaxed text-stone">
              {t(
                "Online stores and business websites built for Nigerian customers: phone first, prices in naira, WhatsApp ready. Tap any screen to open the live site and try it.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section aria-label={t("Business websites")} className="sf-wall -mx-0 overflow-hidden pb-6">
        <Row items={storefronts} laptop label={t("Websites on a laptop")} />
        <Row items={storefronts} reverse label={t("Websites on a phone")} />
      </section>

      <section className="gallery-x py-14 md:py-20">
        <div className="grid gap-8 rounded-[2rem] bg-ink p-7 text-cream md:grid-cols-[1.3fr_1fr] md:items-center md:p-12">
          <div>
            <p className="label text-cream/60">{t("Your store next")}</p>
            <p className="display mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">
              {t("Want one like these")} <em className="text-coral">{t("for your business?")}</em>
            </p>
            <p className="mt-4 max-w-lg text-cream/75">
              {t(
                "Send your products, prices and photos on WhatsApp. Your site is designed around your business and ready to share with customers.",
              )}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 font-medium text-ink transition-transform duration-300 ease-gallery hover:-translate-y-0.5"
            >
              {t("Message Fera on WhatsApp")}
            </a>
            <Link
              to="/studio"
              className="inline-flex items-center justify-center rounded-full border border-cream/40 px-6 py-3.5 font-medium transition-colors hover:border-cream"
            >
              {t("See packages and prices")}
            </Link>
          </div>
        </div>
      </section>

      <NextRoom from="collection" />
    </main>
  );
};

export default StorefrontsPage;
