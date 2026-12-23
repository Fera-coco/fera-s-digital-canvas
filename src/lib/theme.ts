/*
  Light / dark mode for the home page. The choice is remembered; with no choice yet it
  follows the phone or computer setting. index.html sets it before the first paint.
*/
import { useEffect, useState } from "react";

export type Theme = "light" | "dark";
const KEY = "feras-studio-theme";
const EVENT = "feras-studio-theme";

export const getTheme = (): Theme => {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
};

export const setTheme = (t: Theme) => {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem(KEY, t);
  } catch {
    /* private mode: the choice just isn't remembered */
  }
  window.dispatchEvent(new CustomEvent<Theme>(EVENT, { detail: t }));
};

export function useTheme() {
  const [theme, set] = useState<Theme>(getTheme);
  useEffect(() => {
    const on = (e: Event) => set((e as CustomEvent<Theme>).detail);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return [theme, setTheme] as const;
}
