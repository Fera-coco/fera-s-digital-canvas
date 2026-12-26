import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import NextRoom from "@/components/exhibition/NextRoom";
import { usePageMeta } from "@/hooks/use-exhibition";
import { PAGES } from "@/content/seo";
import { storefronts, type Storefront } from "@/content/storefronts";
import { isLiveSoon, WHATSAPP_NUMBER } from "@/content/site";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/*
  Business websites: one wall of moving phones beside the headline, then a plain list of names, then the WhatsApp box.
  Only the hero shows screens. Rows of phones and laptops used to follow it and made the page feel crowded.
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

/* The hero's columns. Every site shows once, and neighbours never share a colour. */
const HERO_COLUMNS = [
  { time: "78s", down: false, slugs: ["roomful", "savour", "regal", "arm-candy", "mina-cole", "brightdoor"] },
  { time: "92s", down: true, slugs: ["99j", "velvet", "wogvintage-hub", "sugarcoat", "teak-and-thread", "bizqueen-cleaning"] },
  { time: "84s", down: false, slugs: ["volt", "zino-martins", "superb-naturals", "full-house", "main-character", "alert-ng"] },
].map((c) => ({ ...c, items: c.slugs.map((slug) => storefronts.find((s) => s.slug === slug)!).filter(Boolean) }));

/* Decoration for the eye and the mouse: the same sites are listed by name underneath, so screen readers and the keyboard skip this. */
const PhoneWall = () => (
  <div
    aria-hidden
    className="sf-wall-hero relative -mx-3 mt-9 flex h-[34rem] gap-3 overflow-hidden sm:h-[40rem] sm:gap-5 lg:absolute lg:inset-y-0 lg:left-1/2 lg:right-0 lg:mx-0 lg:mt-0 lg:h-auto lg:pr-5"
  >
    {HERO_COLUMNS.map((c) => (
      <div key={c.time} className="min-w-0 flex-1">
        <ul className={cn("sf-col", c.down && "sf-col-down")} style={{ "--sf-time": c.time } as CSSProperties}>
          {[...c.items, ...c.items].map((s, i) => {
            const soon = isLiveSoon(s.href);
            return (
              <li key={`${s.slug}-${i}`} className="pb-3 sm:pb-5">
                <a
                  href={soon ? undefined : s.href}
                  target={s.external && !soon ? "_blank" : undefined}
                  rel={s.external && !soon ? "noopener" : undefined}
                  tabIndex={-1}
                  className="group relative block overflow-hidden rounded-[1.15rem] border-[4px] border-ink bg-ink sm:rounded-[1.7rem] sm:border-[6px]"
                >
                  <img
                    src={s.image}
                    alt=""
                    width={540}
                    height={1169}
                    className="block aspect-[540/1169] w-full rounded-[0.9rem] object-cover object-top sm:rounded-[1.3rem]"
                  />
                  <span className="max-lg:hidden">
                    <OpenPill soon={soon} />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    ))}
  </div>
);

const StorefrontsPage = () => {
  usePageMeta(PAGES.websites);
  return (
    <main id="main" className="flex min-h-[100svh] flex-col pt-[var(--header-h)]">
      <section className="relative overflow-hidden lg:flex lg:h-[calc(100svh-var(--header-h))] lg:max-h-[64rem] lg:min-h-[36rem] lg:items-center">
        <div className="gallery-x pt-8 lg:pt-0">
          <div className="lg:w-[calc(50%-1.5rem)]">
            <h1 className="display text-[clamp(3.2rem,16.5vw,5.5rem)] lg:max-w-[4.3em] lg:text-[min(8.6vw,15svh,8.2rem)] lg:[html[lang=fr]_&]:max-w-none lg:[html[lang=fr]_&]:text-[min(6.6vw,13svh,6.4rem)]" data-reveal>
              {t("Websites that bring in orders")}
            </h1>
            <p className="mt-4 max-w-[29rem] text-lg leading-relaxed text-stone lg:mt-7 lg:text-xl lg:leading-relaxed" data-reveal>
              {t("Online stores and business websites for Nigerian customers. Prices in naira, orders on WhatsApp.")}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3 lg:mt-8" data-reveal>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center rounded-full bg-ink px-4 py-3.5 text-[0.95rem] font-medium sm:px-6 sm:text-base text-cream transition-transform duration-300 ease-gallery hover:-translate-y-0.5"
              >
                {t("Get a website like these")}
              </a>
              <Link
                to="/studio"
                className="inline-flex items-center justify-center rounded-full border-[1.5px] border-ink px-4 py-3.5 text-[0.95rem] font-medium sm:px-6 sm:text-base transition-colors hover:bg-ink hover:text-cream"
              >
                {t("See prices")}
              </Link>
            </div>
          </div>
        </div>
        <PhoneWall />
      </section>

      <section aria-label={t("Business websites")} className="gallery-x pt-14 md:pt-20">
        <h2 className="display text-[clamp(2.2rem,5vw,3.5rem)]">{t("Find one like your business")}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-5 md:mt-9 md:grid-cols-3 md:gap-x-10">
          {storefronts.map((s) => {
            const soon = isLiveSoon(s.href);
            return (
              <li key={s.slug} className="border-t border-ink/15">
                <a
                  href={soon ? undefined : s.href}
                  role={soon ? "link" : undefined}
                  aria-disabled={soon || undefined}
                  target={s.external && !soon ? "_blank" : undefined}
                  rel={s.external && !soon ? "noopener" : undefined}
                  className="group block h-full py-3.5 md:py-4"
                >
                  <span className="block font-medium leading-snug underline-offset-4 group-hover:underline md:text-lg">{t(s.kind)}</span>
                  <span className="mt-0.5 block text-sm text-stone">{soon ? t("Live soon") : s.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="gallery-x py-14 md:py-20">
        <div className="grid gap-8 rounded-[2rem] bg-ink p-7 text-cream md:grid-cols-[1.3fr_1fr] md:items-center md:p-12">
          <div>
            <p className="display text-[clamp(2.4rem,6vw,4.5rem)]">{t("Want one like these for your business?")}</p>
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

      <NextRoom from="collection" plain />
    </main>
  );
};

export default StorefrontsPage;
