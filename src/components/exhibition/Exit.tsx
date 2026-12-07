import { useState } from "react";
import { DoorOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import EnquiryForm from "@/components/exhibition/EnquiryForm";
import GuestbookWall from "@/components/exhibition/GuestbookWall";
import LeavingScene from "@/components/exhibition/LeavingScene";
import { mailto, site } from "@/content/site";
import { t } from "@/lib/i18n";

const Exit = () => {
  const [copied, setCopied] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const navigate = useNavigate();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section aria-labelledby="exit-title" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-cream">
      <div className="gallery-x flex flex-1 flex-col pb-10 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <p className="label text-cream/60">{t("Room 04 · The Exit")}</p>
        <h1 id="exit-title" className="display mt-6 max-w-5xl text-[clamp(3rem,9vw,8rem)]" data-reveal>
          {t("Thanks for visiting. Shall we make the")} <em className="italic text-lavender">{t("next exhibit")}</em> {t("together?")}
        </h1>

        <div className="mt-14 grid grid-cols-1 gap-12 pb-20 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-7">
            <p className="max-w-lg text-lg leading-relaxed text-cream/80">
              {t(
                "Tell me about your business and what you need. Fill in the form and Fera will get back to you within a day.",
              )}
            </p>
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="label text-cream/60">{t("Prefer email?")}</p>
            <a
              href={mailto("Project enquiry via Fera's Studio", "Hi Fera,\n\nI'd love to talk about:\n")}
              className="mt-3 inline-block break-all font-serif text-2xl text-cream/90 underline decoration-cream/30 underline-offset-[6px] hover:decoration-cream"
            >
              {site.email}
            </a>
            <button type="button" onClick={copy} className="mt-3 block text-sm text-cream/70 underline-offset-4 hover:underline">
              {copied ? t("Email copied") : t("Copy email address")}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? t("Email address copied to clipboard") : ""}
            </span>
            <p className="label mt-10 text-cream/60">{t("Elsewhere")}</p>
            <ul className="mt-4 border-t border-cream/15">
              {site.socials.map((s) => (
                <li key={s.label} className="border-b border-cream/15">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 text-lg"
                  >
                    {t(s.label)}
                    <span
                      aria-hidden
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-coral text-base text-ink transition-transform duration-300 group-hover:rotate-45"
                    >
                      ↗
                    </span>
                    <span className="sr-only"> {t("(opens in a new tab)")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The visitors' book */}
        <div id="visitors-book" className="scroll-mt-[calc(var(--header-h)+1rem)] border-t border-cream/15 pb-20 pt-14" data-reveal>
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label text-cream/60">{t("The visitors' book")}</p>
              <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">{t("Sign before you go")}</h2>
            </div>
            <p className="max-w-sm text-cream/70">{t("Leave your name (and a little note, if you like) so Fera knows you stopped by.")}</p>
          </div>
          <GuestbookWall dark />
        </div>

        {/* Colophon */}
        <div className="mt-auto flex flex-col gap-4 border-t border-cream/15 pt-6 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {t(site.studio)} · {t(site.person)}
          </p>
          <button
            type="button"
            onClick={() => setLeaving(true)}
            className="inline-flex items-center gap-2 self-start rounded-full border border-cream/40 px-5 py-2.5 text-cream transition-colors hover:bg-cream hover:text-ink md:self-auto"
          >
            {t("Leave the exhibition")} <DoorOpen aria-hidden className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
      {leaving && <LeavingScene onStay={() => (setLeaving(false), navigate("/visit"))} />}
    </section>
  );
};

export default Exit;
