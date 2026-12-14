import { Gift, MessageCircle, Star, TreePine } from "lucide-react";
import { useCurrency } from "@/hooks/use-currency";
import { useSaleOn } from "@/hooks/use-sale";
import { christmasSale, money, saleFromItems, salePackages, whatsapp, type Currency, type PriceItem } from "@/content/pricing";
import { CurrencySwitch } from "@/components/exhibition/PriceList";
import { t, tf } from "@/lib/i18n";

/* A few small festive accents, placed by hand. Decorative only. */
const accents = [
  { Icon: Star, className: "left-[4%] top-10 h-4 w-4 fill-butter text-butter-ink/60" },
  { Icon: TreePine, className: "right-[6%] top-8 h-7 w-7 text-mint-ink/50" },
  { Icon: Star, className: "right-[13%] top-20 hidden h-3 w-3 fill-coral text-coral md:block" },
  { Icon: TreePine, className: "bottom-10 left-[3%] hidden h-6 w-6 text-mint-ink/40 md:block" },
  { Icon: Star, className: "bottom-24 right-[4%] hidden h-3.5 w-3.5 fill-butter text-butter-ink/60 md:block" },
];

const Card = ({ item, currency }: { item: PriceItem; currency: Currency }) => {
  const was = currency === "NGN" ? item.ngn : item.xof;
  const now = currency === "NGN" ? item.sale!.ngn : item.sale!.xof;
  const ask = whatsapp(
    tf("Hi Fera, I'd like the {name} at the Christmas sale price ({price}, was {was}). Here's a bit about my business:", {
      name: t(item.name),
      price: money(now, currency),
      was: money(was, currency),
    }) + "\n",
  );

  return (
    <li className="relative flex flex-col rounded-sm bg-paper p-6 shadow-[0_1px_0_rgba(40,38,36,0.08),0_18px_40px_-28px_rgba(40,38,36,0.35)]">
      <span className="absolute -top-3 right-5 inline-flex items-center gap-1 rounded-full bg-coral px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-ink">
        <Star aria-hidden className="h-3 w-3 fill-butter text-ink" strokeWidth={1.75} />
        {tf("−{n}%", { n: christmasSale.percent })}
      </span>
      <h3 className="font-serif text-[1.9rem] leading-[1.05]">{t(item.name)}</h3>
      <p className="mt-3 text-sm leading-relaxed text-stone">{t(item.includes)}</p>
        {item.free && (
          <p className="mt-4 flex items-start gap-1.5 text-xs leading-snug text-ink/80">
            <Gift aria-hidden className="mt-px h-3.5 w-3.5 shrink-0 text-coral-ink" strokeWidth={2} />
            <span>
              {t("Free:")} {t(item.free)}
            </span>
          </p>
        )}

      <div className="mt-auto pt-6">
        <p className="tabular-nums">
          <s className="text-base text-stone">
            <span className="sr-only">{t("Was")} </span>
            {t(money(was, currency))}
          </s>
          <span className="sr-only"> {t("Christmas sale price")}</span>
          <span className="mt-1 block font-serif text-[2.4rem] leading-none">{t(money(now, currency))}</span>
        </p>
        <p className="mt-2 text-xs font-medium text-coral-ink">{tf("You save {amount}", { amount: money(was - now, currency) })}</p>
        <a
          href={ask}
          target="_blank"
          rel="noreferrer"
          className="btn-ink mt-5 w-full"
          aria-label={tf("Message Fera on WhatsApp about the {name}", { name: t(item.name) })}
        >
          <MessageCircle aria-hidden className="h-4 w-4" strokeWidth={2} />
          {t("Chat on WhatsApp")}
        </a>
      </div>
    </li>
  );
};

/* The Christmas sale at the top of the pricing page (/studio). Renders nothing once the sale is over. */
const ChristmasSale = () => {
  const on = useSaleOn();
  const [currency, choose] = useCurrency();
  if (!on) return null;

  return (
    <section
      id="christmas-sale"
      aria-labelledby="christmas-sale-title"
      className="relative overflow-hidden pb-20 pt-[calc(var(--header-h)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+4.5rem)]"
    >
      {accents.map(({ Icon, className }, i) => (
        <Icon key={i} aria-hidden strokeWidth={1.5} className={`pointer-events-none absolute ${className}`} />
      ))}

      <div className="gallery-x relative">
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label flex items-center gap-2 text-stone">
              <TreePine aria-hidden className="h-4 w-4 text-mint-ink" strokeWidth={1.75} />
              {t("Christmas sale · Monday 14 to Sunday 20 December")}
            </p>
            <h2 id="christmas-sale-title" className="display mt-4 text-[clamp(2.8rem,6.5vw,5.25rem)]">
              {t("25% off")} <em className="italic">{t("every")}</em> {t("website.")}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/85">
              {t("Book your website this week and pay 50% to start. Prices go back to normal after Sunday 20 December.")}
            </p>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p id="sale-currency-label" className="label mb-2 text-stone">
              {t("Show prices in")}
            </p>
            <CurrencySwitch currency={currency} onChoose={choose} labelledBy="sale-currency-label" />
          </div>
        </header>

        <ul className="mt-14 grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {salePackages.map((item) => (
            <Card key={item.name} item={item} currency={currency} />
          ))}
        </ul>

        <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {saleFromItems.map((item) => {
            const was = currency === "NGN" ? item.ngn : item.xof;
            const now = currency === "NGN" ? item.sale!.ngn : item.sale!.xof;
            return (
              <li key={item.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <p className="flex items-center gap-2 font-medium">
                  <Star aria-hidden className="h-3 w-3 shrink-0 fill-coral text-coral" strokeWidth={1.75} />
                  {t(item.name)}
                </p>
                <p className="tabular-nums">
                  <span className="mr-1 text-sm text-stone">{t("From")}</span>
                  <s className="mr-2 text-sm text-stone">
                    <span className="sr-only">{t("Was")} </span>
                    {t(money(was, currency))}
                  </s>
                  <span className="sr-only">{t("Christmas sale price")} </span>
                  <span className="font-serif text-2xl">{t(money(now, currency))}</span>
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-col gap-3 text-sm text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>{t("Every package includes 30 days of free fixes after launch.")}</p>
          <a
            href="#prices"
            onClick={(e) => {
              const target = document.getElementById("prices");
              if (!target) return;
              e.preventDefault();
              // land the price list just under the fixed header (html already scrolls smoothly unless motion is reduced)
              const header = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
              window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - header });
              history.replaceState(null, "", "#prices");
            }}
            className="link-underline w-fit font-medium text-ink"
          >
            {t("See full price list")} <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ChristmasSale;
