import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/use-exhibition";
import { PAGES } from "@/content/seo";
import { money, priceGroups, whatsapp } from "@/content/pricing";
import { WHATSAPP_DISPLAY } from "@/content/openCall";
import { mailto, site } from "@/content/site";
import {
  refundAfter,
  refundLead,
  refundRows,
  refundStart,
  TERMS_PACKAGES,
  TERMS_UPDATED,
  termsAgreement,
  termsIntro,
  termsPackagesAfter,
  termsPackagesLead,
  termsSections,
} from "@/content/terms";
import { t } from "@/lib/i18n";

/*
  Terms & refund policy: the client agreement every paid project runs on.
  Text lives in src/content/terms.ts; prices come from the price list.
*/

const packages = TERMS_PACKAGES.map((name) => priceGroups[0].items.find((i) => i.name === name)).filter(
  (i): i is NonNullable<typeof i> => Boolean(i),
);

const SectionHead = ({ no, title, id }: { no: number; title: string; id: string }) => (
  <div className="lg:col-span-4">
    <span className="tabular-nums font-mono text-xs text-stone">{String(no).padStart(2, "0")}</span>
    <h2 id={id} className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.05]">
      {t(title)}
    </h2>
  </div>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-5 space-y-3 text-base leading-relaxed text-ink/85">
    {items.map((p) => (
      <li key={p} className="flex gap-3">
        <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
        <span>{t(p)}</span>
      </li>
    ))}
  </ul>
);

const TermsPage = () => {
  usePageMeta(PAGES.terms);
  let no = 1;

  return (
    <main id="main" className="pb-24 pt-[calc(var(--header-h)+3.5rem)] md:pt-[calc(var(--header-h)+5rem)]">
      <div className="gallery-x">
        {/* title */}
        <header className="max-w-4xl" data-reveal>
          <p className="label text-stone">{t("Client agreement · Refund policy")}</p>
          <h1 className="display mt-5 text-[clamp(3.2rem,8vw,6.5rem)]">
            {t("Terms &")} <em className="italic">{t("refund policy")}</em>
          </h1>
          <div className="mt-7 max-w-2xl space-y-4 text-lg leading-relaxed text-ink/85">
            {termsIntro.map((p) => (
              <p key={p}>{t(p)}</p>
            ))}
          </div>
          <p className="label mt-6 text-stone">
            {t("Last updated")} {t(TERMS_UPDATED)}
          </p>
          <nav aria-label={t("On this page")} className="mt-8 flex flex-wrap gap-2">
            <a href="#refunds" className="rounded-full bg-ink px-4 py-2 text-sm text-cream">
              {t("Jump to the refund policy")}
            </a>
            <Link to="/studio#prices" className="rounded-full border border-ink/70 px-4 py-2 text-sm">
              {t("See the price list")}
            </Link>
          </nav>
        </header>

        <div className="mt-16 divide-y divide-ink/15 border-y border-ink/15">
          {/* packages */}
          <section aria-labelledby="t-packages" className="grid gap-6 py-12 lg:grid-cols-12" data-reveal>
            <SectionHead no={no++} title="Packages and prices" id="t-packages" />
            <div className="lg:col-span-8">
              <p className="text-lg leading-relaxed text-ink/85">{t(termsPackagesLead)}</p>
              <div className="mt-6 overflow-x-auto rounded-sm border border-ink/15 bg-paper">
                <table className="w-full min-w-[30rem] text-left text-sm">
                  <thead>
                    <tr className="border-b border-ink/15 text-stone">
                      <th scope="col" className="p-4 font-medium">{t("Package")}</th>
                      <th scope="col" className="p-4 text-right font-medium">{t("Naira")}</th>
                      <th scope="col" className="p-4 text-right font-medium">{t("CFA franc")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {packages.map((p) => (
                      <tr key={p.name} className="border-b border-ink/10 last:border-0 align-top">
                        <th scope="row" className="p-4 font-normal">
                          <span className="block font-medium">{t(p.name)}</span>
                          <span className="mt-1 block text-stone">{t(p.includes)}</span>
                        </th>
                        <td className="tabular-nums whitespace-nowrap p-4 text-right font-serif text-xl">{money(p.ngn, "NGN")}</td>
                        <td className="tabular-nums whitespace-nowrap p-4 text-right font-serif text-xl">{t(money(p.xof, "XOF"))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-5 text-base leading-relaxed text-ink/85">{t(termsPackagesAfter)}</p>
            </div>
          </section>

          {/* the agreement */}
          {termsSections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`t-${s.id}`} className="grid scroll-mt-[calc(var(--header-h)+1rem)] gap-6 py-12 lg:grid-cols-12" data-reveal>
              <SectionHead no={no++} title={s.title} id={`t-${s.id}`} />
              <div className="lg:col-span-8">
                <p className="text-lg leading-relaxed text-ink/85">{t(s.lead)}</p>
                {s.points && <Bullets items={s.points} />}
                {s.after && <p className="mt-5 text-base leading-relaxed text-ink/85">{t(s.after)}</p>}
              </div>
            </section>
          ))}

          {/* refunds */}
          <section
            id="refunds"
            aria-labelledby="t-refunds"
            className="grid scroll-mt-[calc(var(--header-h)+1rem)] gap-6 py-12 lg:grid-cols-12"
            data-reveal
          >
            <SectionHead no={no++} title="Refund policy" id="t-refunds" />
            <div className="lg:col-span-8">
              <p className="text-lg leading-relaxed text-ink/85">{t(refundLead)}</p>
              <p className="mt-4 rounded-sm bg-blush/60 px-4 py-3 text-base leading-relaxed">{t(refundStart)}</p>
              <dl className="mt-6 overflow-hidden rounded-sm border border-ink/15 bg-paper">
                {refundRows.map((r) => (
                  <div key={r.when} className="grid gap-1 border-b border-ink/10 p-4 last:border-0 sm:grid-cols-2 sm:gap-6">
                    <dt className="font-medium">{t(r.when)}</dt>
                    <dd className="text-ink/85">{t(r.then)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-base leading-relaxed text-ink/85">{t(refundAfter)}</p>
            </div>
          </section>
        </div>

        {/* agree + ask */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12" data-reveal>
          <p className="text-lg leading-relaxed text-ink/85 lg:col-span-7">{t(termsAgreement)}</p>
          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <p className="label text-stone">{t("Questions about these terms?")}</p>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href={whatsapp("Hi Fera, I have a question about your terms and refund policy:\n")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-medium text-ink transition-transform duration-300 ease-gallery hover:-translate-y-0.5"
              >
                {t("WhatsApp")} {t(WHATSAPP_DISPLAY)}
              </a>
              <a
                href={mailto("Question about your terms", "Hi Fera,\n\nI have a question about your terms and refund policy:\n")}
                className="inline-flex items-center gap-2 rounded-full border border-ink/70 px-6 py-3 font-medium"
              >
                {t("Email")} {t(site.email)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TermsPage;
