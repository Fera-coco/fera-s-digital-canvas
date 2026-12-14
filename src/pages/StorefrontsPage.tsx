import { Link } from "react-router-dom";
import NextRoom from "@/components/exhibition/NextRoom";
import { usePageMeta } from "@/hooks/use-exhibition";
import { PAGES } from "@/content/seo";
import { storefronts, type Storefront } from "@/content/storefronts";
import { WHATSAPP_NUMBER } from "@/content/site";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/*
  Business websites: a moving wall of phone screenshots, one per business site the studio has built.
  Each screenshot opens the live site. Two rows drift in opposite directions and pause on hover or focus;
  with reduced motion the rows sit still and scroll sideways instead.
*/

const waLink = () =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("Hi Fera, I saw the websites you built. I'd like a website for my business."))}`;

const Shot = ({ s, copy = false }: { s: Storefront; copy?: boolean }) => (
  <li className="shrink-0" aria-hidden={copy || undefined}>
    <a
      href={s.href}
      target={s.external ? "_blank" : undefined}
      rel={s.external ? "noopener" : undefined}
      tabIndex={copy ? -1 : undefined}
      className="group block w-[11.5rem] sm:w-[14.5rem] lg:w-[16rem]"
    >
      <span className="relative block overflow-hidden rounded-[1.6rem] border-[5px] border-ink bg-ink shadow-[0_18px_40px_-18px_rgba(40,38,36,.55)] transition-transform duration-500 ease-gallery group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
        <img
          src={s.image}
          alt={copy ? "" : t(`${s.name} on a phone: ${s.kind}`)}
          width={540}
          height={1169}
          loading="lazy"
          className="block aspect-[540/1169] w-full object-cover object-top"
        />
        <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-full bg-cream/95 py-1.5 pl-3 pr-1.5 text-[0.72rem] font-medium text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-sm:opacity-100">
          {t("Open the site")}
          <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-coral text-xs">
            →
          </span>
        </span>
      </span>
      <span className="mt-3 block px-1 font-serif text-xl leading-tight">{s.name}</span>
      <span className="block px-1 text-sm text-stone">{t(s.kind)}</span>
    </a>
  </li>
);

const Row = ({ items, reverse = false, label }: { items: Storefront[]; reverse?: boolean; label: string }) => (
  <div className="sf-row group/row relative overflow-x-auto overflow-y-visible py-4 [scrollbar-width:none]" role="region" aria-label={label}>
    <ul className={cn("sf-track flex w-max gap-5 sm:gap-8", reverse && "sf-reverse")}>
      {items.map((s) => (
        <Shot key={s.slug} s={s} />
      ))}
      {items.map((s) => (
        <Shot key={`${s.slug}-copy`} s={s} copy />
      ))}
    </ul>
  </div>
);

const StorefrontsPage = () => {
  usePageMeta(PAGES.websites);
  const rowA = storefronts;
  const rowB = [...storefronts.slice(4), ...storefronts.slice(0, 4)];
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
        <Row items={rowA} label={t("Websites, row one")} />
        <Row items={rowB} reverse label={t("Websites, row two")} />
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
