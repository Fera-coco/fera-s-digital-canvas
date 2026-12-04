/*
  A tiny, cookie-free page counter for the back room's "Website visits" tab.
  Stores two random ids (no personal data): one per browser, one per visit.
  Your own browser is skipped once you've signed in to the back room.
*/
const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => (b % 36).toString(36)).join("");

const store = (s: Storage | undefined, k: string) => {
  try {
    if (!s) return { id: rid(), fresh: true };
    const v = s.getItem(k);
    if (v) return { id: v, fresh: false };
    const id = rid();
    s.setItem(k, id);
    return { id, fresh: true };
  } catch {
    return { id: rid(), fresh: true };
  }
};

export const markOwner = () => {
  try {
    localStorage.setItem("fs-skip-visits", "1");
  } catch {
    /* ignore */
  }
};

const skip = () => {
  try {
    if (localStorage.getItem("fs-skip-visits")) return true;
  } catch {
    /* ignore */
  }
  const host = location.hostname;
  return import.meta.env.DEV || navigator.webdriver || host === "localhost" || host === "127.0.0.1";
};

/*
  Where a visit came from. Apps like WhatsApp, Instagram and TikTok often hide the
  referrer, so we check, in order: a ?from= / ?utm_source= tag on the link,
  the referrer, an Android app referrer, then the in-app browser's user agent.
*/
const TAGS: Record<string, string> = { wa: "whatsapp", ig: "instagram", tt: "tiktok", li: "linkedin", fb: "facebook", x: "x.com", gbp: "google", qr: "qr-code" };
const clean = (v: string) => v.toLowerCase().replace(/[^a-z0-9.-]/g, "").slice(0, 60);
const sourceOf = (): string | null => {
  try {
    const q = new URLSearchParams(location.search);
    const tag = q.get("from") || q.get("utm_source") || q.get("ref");
    if (tag) {
      const c = clean(tag);
      if (c.length >= 2) return TAGS[c] ?? (c.length >= 3 ? c : null);
    }
  } catch {
    /* ignore */
  }
  const r = document.referrer;
  if (r) {
    if (r.startsWith("android-app://")) {
      const app = r.slice(14).split("/")[0];
      if (/whatsapp/.test(app)) return "whatsapp";
      if (/instagram/.test(app)) return "instagram";
      if (/zhiliaoapp|tiktok|musically/.test(app)) return "tiktok";
      if (/linkedin/.test(app)) return "linkedin";
      if (/facebook|katana/.test(app)) return "facebook";
      if (/googlequicksearchbox|google/.test(app)) return "google";
      return clean(app) || null;
    }
    try {
      const h = new URL(r).hostname.replace(/^www\.|^m\.|^l\.|^lm\./, "");
      if (h && h !== location.hostname) return h;
    } catch {
      /* ignore */
    }
  }
  const ua = navigator.userAgent;
  if (/Instagram/i.test(ua)) return "instagram";
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return "facebook";
  if (/musical_ly|BytedanceWebview|TikTok/i.test(ua)) return "tiktok";
  if (/LinkedInApp/i.test(ua)) return "linkedin";
  if (/Snapchat/i.test(ua)) return "snapchat";
  if (/Twitter/i.test(ua)) return "x.com";
  return null;
};

let last = "";
export const trackVisit = (path: string) => {
  if (path === last || path.startsWith("/open-call/admin") || skip()) return;
  last = path;
  const visitor = store(window.localStorage, "fs-visitor");
  const session = store(window.sessionStorage, "fs-session");
  const referrer = session.fresh ? sourceOf() : null;
  const w = Math.min(screen.width, screen.height);
  const device = w < 600 ? "Mobile" : w < 1000 && matchMedia("(pointer: coarse)").matches ? "Tablet" : "Desktop";
  const body = JSON.stringify({ path, referrer, device, visitor: visitor.id, session: session.id, entry: session.fresh, isNew: visitor.fresh });
  fetch("/api/visit", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => undefined);
};
