import { useState } from "react";
import { backendReady, getSupabase } from "@/lib/supabase";
import { WHATSAPP_NUMBER } from "@/content/site";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/*
  Project enquiry form on the Exit (contact) page.
  Saves to the `enquiries` table (Fera reads them in the back office) and
  always offers WhatsApp as well. If the backend isn't set up, or saving fails,
  the same message opens in WhatsApp so no enquiry is lost.
*/

const NEEDS = ["Business website", "Online store", "Logo & branding", "Google & SEO", "Social media", "Something else"] as const;
const WHEN = ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"] as const;

const field =
  "mt-2 w-full rounded-xl border border-cream/25 bg-cream/5 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-coral focus:outline-none";

const EnquiryForm = () => {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [business, setBusiness] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [when, setWhen] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [err, setErr] = useState("");

  const toggle = (n: string) => setNeeds((v) => (v.includes(n) ? v.filter((x) => x !== n) : [...v, n]));

  const waText = () =>
    [
      `Hi Fera, I'd like to talk about a project.`,
      ``,
      `Name: ${name.trim()}`,
      business.trim() && `Business: ${business.trim()}`,
      `Contact: ${contact.trim()}`,
      needs.length > 0 && `I need: ${needs.join(", ")}`,
      when && `When: ${when}`,
      message.trim() && `\n${message.trim()}`,
    ]
      .filter((l): l is string => typeof l === "string" && l !== "")
      .join("\n");
  const waHref = () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText())}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (trap) return setState("sent"); // bots fill the hidden field
    if (!name.trim() || !contact.trim() || !message.trim()) return setErr(t("Please add your name, how to reach you, and a short message."));
    if (!backendReady) {
      window.open(waHref(), "_blank", "noopener");
      return setState("sent");
    }
    setState("sending");
    try {
      const sb = await getSupabase();
      const { error } = await sb.from("enquiries").insert({
        name: name.trim().slice(0, 80),
        contact: contact.trim().slice(0, 120),
        business: business.trim().slice(0, 120) || null,
        needs,
        timeline: when || null,
        message: message.trim().slice(0, 2000),
      });
      if (error) throw error;
      setState("sent");
    } catch {
      setState("idle");
      setErr(t("That didn't send. Please use the WhatsApp button instead, it goes straight to Fera."));
    }
  };

  if (state === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-cream/20 bg-cream/5 p-8">
        <p className="label text-mint">{t("Enquiry received")}</p>
        <p className="mt-3 font-serif text-3xl">{t("Thank you! Fera will get back to you within a day.")}</p>
        <p className="mt-3 text-cream/70">{t("Want a faster reply? Send the same message on WhatsApp.")}</p>
        <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-mint text-ink hover:-translate-y-0.5">
          {t("Send on WhatsApp")} <span aria-hidden>↗</span>
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-cream/20 bg-cream/5 p-6 md:p-8">
      <p className="label text-cream/60">{t("Start a project")}</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-cream/80">
          {t("Your name")} *
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required maxLength={80} />
        </label>
        <label className="text-sm text-cream/80">
          {t("WhatsApp number or email")} *
          <input className={field} value={contact} onChange={(e) => setContact(e.target.value)} required maxLength={120} placeholder="+234… / you@email.com" />
        </label>
        <label className="text-sm text-cream/80 sm:col-span-2">
          {t("Business or brand name")}
          <input className={field} value={business} onChange={(e) => setBusiness(e.target.value)} maxLength={120} placeholder={t("Optional")} />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm text-cream/80">{t("What do you need?")}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {NEEDS.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={needs.includes(n)}
              onClick={() => toggle(n)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors",
                needs.includes(n) ? "border-coral bg-coral text-ink" : "border-cream/30 text-cream hover:border-cream",
              )}
            >
              {t(n)}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block text-sm text-cream/80">
        {t("When do you need it?")}
        <select className={cn(field, "appearance-none")} value={when} onChange={(e) => setWhen(e.target.value)}>
          <option value="" className="text-ink">{t("Choose one")}</option>
          {WHEN.map((w) => (
            <option key={w} value={w} className="text-ink">
              {t(w)}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-6 block text-sm text-cream/80">
        {t("Tell me about your project")} *
        <textarea
          className={cn(field, "min-h-[130px] resize-y")}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          maxLength={2000}
          placeholder={t("What does your business do, and what should the website help with?")}
        />
      </label>

      {/* hidden from people, catches bots */}
      <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" aria-hidden />

      {err && (
        <p role="alert" className="mt-4 text-sm text-coral">
          {err}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={state === "sending"} className="btn bg-coral text-ink hover:-translate-y-0.5 hover:bg-[#f59d8d] disabled:opacity-60">
          {state === "sending" ? t("Sending…") : t("Send enquiry")}
        </button>
        <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn border border-cream/40 text-cream hover:bg-cream hover:text-ink">
          {t("Or message on WhatsApp")} <span aria-hidden>↗</span>
        </a>
      </div>
    </form>
  );
};

export default EnquiryForm;
