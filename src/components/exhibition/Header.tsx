import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { roomFor, rooms, site, WALK } from "@/content/site";
import { OPEN_CALL_PATH } from "@/content/openCall";
import { cn } from "@/lib/utils";
import SaleBar from "@/components/exhibition/SaleBar";
import { applyLang, getLang, t, tf } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import LogoMark from "@/components/LogoMark";

/*
  The gallery's signage.
  A quiet bar that tells you which room you're in, plus a "Floor plan" button
  that opens a full-screen map of every room in giant type.
*/
const NAV = [
  { to: "/", label: "Home" },
  { to: "/collection", label: "Work" },
  { to: "/#build", label: "What we build" },
  { to: "/studio", label: "Prices" },
  { to: "/gallery", label: "The Gallery" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const { pathname } = useLocation();
  const current = roomFor(pathname);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const accent = rooms.find((r) => r.id === hovered)?.tone;
  const [theme, chooseTheme] = useTheme();
  const onHome = pathname === "/";
  const dark = (pathname === "/contact" || (onHome && theme === "dark")) && !open;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[90] rounded-full bg-ink px-4 py-2 text-sm text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t("Skip to content")}
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] h-[var(--header-h)] backdrop-blur-md transition-colors duration-500",
          dark ? "bg-ink/85 text-cream" : "bg-cream/85 text-ink",
        )}
      >
        <SaleBar />
        <div className="gallery-x grid h-[calc(var(--header-h)-var(--bar-h))] grid-cols-[1fr_auto] items-center gap-3 max-sm:px-4 sm:gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <Link to="/" className="flex items-center gap-2 justify-self-start" aria-label={tf("{studio}, home", { studio: site.studio })}>
            <LogoMark className="h-8 w-7 sm:h-9 sm:w-8 [&>svg]:h-full [&>svg]:w-full" bg={dark ? "#141414" : "#FFFFFF"} f={dark ? "#FFFFFF" : "#141414"} />
            <span className="display text-[1.4rem] leading-none sm:text-[1.65rem]">Fera's <i className="text-coral">Studio</i></span>
          </Link>

          {/* Main navigation */}
          <nav aria-label={t("Main")} className="hidden items-center gap-6 text-[15px] lg:flex xl:gap-7">
            {NAV.map((l) => {
              const here = l.to === pathname || (l.to === "/gallery" && (pathname === "/visit" || pathname === "/gallery"));
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  aria-current={here ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-[#F25CA2] after:transition-[width] after:duration-300 hover:after:w-full",
                    here ? "font-semibold after:w-full" : "after:w-0",
                    dark ? (here ? "text-cream" : "text-cream/70 hover:text-cream") : here ? "text-ink" : "text-stone hover:text-ink",
                  )}
                >
                  {t(l.label)}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 justify-self-end sm:gap-3">
            <Link
              to="/#quote"
              className={cn("hidden whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-transform duration-300 ease-gallery hover:-translate-y-0.5 sm:inline-flex", dark ? "bg-coral text-ink" : "bg-ink text-cream")}
            >
              {t("Get a quote")}
            </Link>
            {onHome && (
              <button
                type="button"
                onClick={() => chooseTheme(theme === "dark" ? "light" : "dark")}
                aria-label={theme === "dark" ? t("Switch to light mode") : t("Switch to dark mode")}
                className={cn("grid h-9 w-9 place-items-center rounded-full border transition-colors", dark ? "border-cream/60 text-cream" : "border-ink/70 text-ink")}
              >
                {theme === "dark" ? (
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
                )}
              </button>
            )}
            <LangSwitch dark={dark} />
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="floor-plan"
              onClick={() => setOpen((o) => !o)}
              className={cn(
                "group flex items-center gap-1 whitespace-nowrap rounded-full border py-2 pl-3 pr-2 text-[13px] sm:gap-2 sm:pl-4 sm:pr-3 sm:text-sm",
                dark ? "border-cream/60" : "border-ink/70",
              )}
            >
              {open ? (
                t("Close")
              ) : (
                <>
                  <span className="sm:hidden">{t("Menu")}</span>
                  <span className="hidden sm:inline">{t("Floor plan")}</span>
                </>
              )}
              <span
                aria-hidden
                className={cn(
                  "flex h-5 w-5 items-center justify-center text-lg leading-none max-[359px]:hidden transition-transform duration-500 ease-gallery",
                  open ? "rotate-45" : "group-hover:rotate-90",
                )}
              >
                +
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen floor plan */}
      <div
        id="floor-plan"
        role="dialog"
        aria-modal="true"
        aria-label={t("Floor plan")}
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-cream pt-[var(--header-h)] transition-[clip-path,visibility] duration-700 ease-gallery",
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]",
        )}
      >
        {/* a wash of the hovered room's colour */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: accent ? `radial-gradient(60% 70% at 75% 55%, ${accent}66, transparent 70%)` : undefined,
            opacity: accent ? 1 : 0,
          }}
        />
        <nav className="gallery-x relative flex flex-1 flex-col justify-center py-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="label text-stone">
              {t("Floor plan ·")} {t(rooms.length)} {t("rooms · choose where to go")}
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/websites"
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="rounded-full bg-coral px-4 py-2 text-sm font-medium text-ink"
              >
                {t("See the business websites →")}
              </Link>
              <Link
                to={OPEN_CALL_PATH}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="rounded-full border border-ink/70 px-4 py-2 text-sm font-medium"
              >
                {t("Special exhibition: The Open Call")}
              </Link>
              <Link
                to={WALK.path}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="rounded-full bg-lavender px-4 py-2 text-sm font-medium"
              >
                {t("Take the gallery walk →")}
              </Link>
            </div>
          </div>
          <ol className="space-y-1">
            {rooms.map((r, i) => {
              const here = current?.id === r.id;
              return (
                <li key={r.id}>
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    to={r.path}
                    tabIndex={open ? 0 : -1}
                    aria-current={here ? "page" : undefined}
                    onMouseEnter={() => setHovered(r.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(r.id)}
                    onBlur={() => setHovered(null)}
                    onClick={() => setOpen(false)}
                    className="group grid grid-cols-[3rem_1fr] items-center gap-3 sm:grid-cols-[4.5rem_1fr_auto]"
                    style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                  >
                    <span className="font-mono text-xs text-stone">{t(r.no)}</span>
                    <span
                      className={cn(
                        "display text-[clamp(2.8rem,9vw,7.5rem)] transition-[transform,color] duration-500 ease-gallery group-hover:translate-x-3 group-focus-visible:translate-x-3",
                        here && "italic",
                      )}
                    >
                      {t(r.label)}
                    </span>
                    <span className="label hidden max-w-[16rem] text-right text-stone opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
                      {here ? t("You are here") : t(r.blurb)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
        <div className="gallery-x relative flex flex-col gap-3 border-t border-ink/15 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-stone">{t("Open for freelance projects and collaborations.")}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="link-underline">
              {t(site.email)}
            </a>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="link-out">
                {t(s.label)} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

/* EN / FR: one tap switches the whole site, and the choice is remembered. */
const LangSwitch = ({ dark }: { dark: boolean }) => {
  const lang = getLang();
  const next = lang === "en" ? "fr" : "en";
  return (
    <button
      type="button"
      onClick={() => applyLang(next, true)}
      lang={next}
      aria-label={next === "fr" ? "Voir le site en français" : "View the site in English"}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1 rounded-full border px-2 font-mono sm:h-9 sm:px-2.5 text-[11px] uppercase tracking-wider",
        dark ? "border-cream/60 text-cream" : "border-ink/70 text-ink",
      )}
    >
      <span className={lang === "en" ? "font-bold" : "opacity-50"}>EN</span>
      <span aria-hidden className="opacity-40">/</span>
      <span className={lang === "fr" ? "font-bold" : "opacity-50"}>FR</span>
    </button>
  );
};

export default Header;
