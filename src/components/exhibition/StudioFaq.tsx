import { Plus } from "lucide-react";
import { STUDIO_FAQ } from "@/content/studioFaq";
import { t } from "@/lib/i18n";

/* Common questions, answered plainly. The same answers go to search engines and AI assistants as FAQ data. */
const StudioFaq = () => (
  <section id="questions" aria-labelledby="questions-title" className="scroll-mt-[calc(var(--header-h)+1rem)] py-20 md:py-28">
    <div className="gallery-x grid gap-10 lg:grid-cols-12">
      <header className="lg:col-span-4" data-reveal>
        <p className="label text-stone">{t("Questions")}</p>
        <h2 id="questions-title" className="display mt-4 text-[clamp(2.6rem,5.5vw,4.5rem)]">
          {t("Before you ask")}
        </h2>
        <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink/85">
          {t("What business owners usually want to know before they start a website.")}
        </p>
      </header>
      <div className="lg:col-span-8" data-reveal>
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {STUDIO_FAQ.map((f) => (
            <li key={f.q}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[1.15rem] font-medium leading-snug marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>{t(f.q)}</span>
                  <Plus aria-hidden className="mt-1 h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/80">{t(f.a)}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default StudioFaq;
