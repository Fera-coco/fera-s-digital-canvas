import { Link } from "react-router-dom";
import { site } from "@/content/site";
import { OPEN_CALL_PATH } from "@/content/openCall";
import { whatsapp } from "@/content/pricing";
import { t } from "@/lib/i18n";

/* The footer on every page: the studio, where to go, where to follow, how to reach us. */

const SocialIcon = ({ id }: { id: string }) => {
  const paths: Record<string, JSX.Element> = {
    tiktok: <><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 4c.5 2.5 2.3 4 5 4" /></>,
    instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" /></>,
    linkedin: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5V16M8 7.8v.01M12 16v-5.5M12 13c0-1.5 1-2.5 2.3-2.5S16 11.3 16 13v3" /></>,
    x: <path d="M5 5l14 14M19 5L5 19" />,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-[19px] w-[19px]">
      {paths[id]}
    </svg>
  );
};

const explore = [
  { to: "/", label: "Home" },
  { to: "/collection", label: "Work" },
  { to: "/#build", label: "What we build" },
  { to: "/studio", label: "Prices" },
  { to: "/gallery", label: "The Gallery" },
  { to: OPEN_CALL_PATH, label: "Open Call 2026" },
];

const SiteFooter = () => (
  <footer className="mt-auto bg-[#141414] px-5 pb-9 pt-16 text-white sm:px-[clamp(20px,4.5vw,64px)] sm:pt-20">
    <p className="font-serif text-[64px] leading-[.9] tracking-[-0.02em] sm:text-[120px]">
      {t("Fera's")} <i className="text-[#F25CA2]">{t("Studio")}</i>
    </p>
    <div className="mt-12 grid grid-cols-2 gap-8 sm:mt-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div className="col-span-2 lg:col-span-1">
        <p className="max-w-xs text-[15px] leading-relaxed text-[#CFC6CA]">
          {t("A web design studio in Cotonou building websites for businesses, creators and events in Nigeria, Benin and worldwide.")}
        </p>
        <div className="mt-5 flex gap-2.5">
          {site.footerSocials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#3A3537] transition-colors duration-300 hover:border-[#F25CA2] hover:bg-[#F25CA2] hover:text-[#141414]"
            >
              <SocialIcon id={s.id} />
            </a>
          ))}
        </div>
      </div>
      <nav aria-label={t("Explore")}>
        <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#F25CA2]">{t("Explore")}</h2>
        <ul className="space-y-2 text-[15px] text-[#CFC6CA]">
          {explore.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-white">{t(l.label)}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#F25CA2]">{t("Follow")}</h2>
        <ul className="space-y-2 text-[15px] text-[#CFC6CA]">
          {site.footerSocials.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {s.label} · {s.handle}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="col-span-2 sm:col-span-1">
        <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#F25CA2]">{t("Contact")}</h2>
        <ul className="space-y-2 text-[15px] text-[#CFC6CA]">
          <li><a href={whatsapp("Hi Fera, I'd like a quote for a website.")} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp {site.phoneDisplay}</a></li>
          <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
          <li>{t("Cotonou, Benin · Working worldwide")}</li>
        </ul>
      </div>
    </div>
    <div className="mt-14 flex flex-col gap-2 border-t border-[#2E2A2C] pt-6 text-sm text-[#9B9195] sm:flex-row sm:justify-between">
      <p>© 2026 {t("Fera's Studio. Website design in Nigeria, Benin and beyond.")}</p>
      <p>{t("Prices in naira, CFA or US dollars · English and French")}</p>
    </div>
  </footer>
);

export default SiteFooter;
