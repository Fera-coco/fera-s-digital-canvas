import { useCallback, useEffect, useState } from "react";
import type { Currency } from "@/content/pricing";
import { getLang } from "@/lib/i18n";

const STORE = "feras-studio-currency";
const EVENT = "feras-studio-currency";

/* Prices follow the language: English shows naira, French shows CFA. A visitor can still
   pick the other currency; that choice is remembered for the language it was made in. */
const initial = (): Currency => {
  const lang = getLang();
  try {
    const saved = localStorage.getItem(STORE);
    const [savedLang, savedCur] = (saved ?? "").split(":");
    if (savedLang === lang && (savedCur === "NGN" || savedCur === "XOF")) return savedCur;
  } catch {
    /* storage unavailable */
  }
  return lang === "fr" ? "XOF" : "NGN";
};

export function useCurrency() {
  const [currency, setCurrency] = useState<Currency>("NGN");
  useEffect(() => {
    setCurrency(initial());
    const sync = (e: Event) => setCurrency((e as CustomEvent<Currency>).detail);
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  const choose = useCallback((c: Currency) => {
    try {
      localStorage.setItem(STORE, `${getLang()}:${c}`);
    } catch {
      /* storage unavailable */
    }
    window.dispatchEvent(new CustomEvent<Currency>(EVENT, { detail: c }));
  }, []);
  return [currency, choose] as const;
}
