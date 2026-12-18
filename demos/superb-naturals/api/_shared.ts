/*
  Shared by api/order.ts and api/paid.ts. Files starting with "_" are not
  turned into routes by Vercel.
*/

export type Line = { label: string; qty: number; price: number };

export type Order = {
  ref: string;
  name: string;
  phone: string;
  email: string;
  area: string;
  address: string;
  note: string;
  zone: string;
  fee: number | null;
  lines: Line[];
  products: number;
  total: number;
  totalText: string;
  when: string;
  /* Set once the owner confirms payment; carried in the later links. */
  paid?: number;
};

export const DEFAULT_FROM = "Superb Naturals <orders@superbnaturals.com.ng>";

export const naira = (n: number) => "₦" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export const lagosTime = (d: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(d);

export const waNumber = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("234") ? d : "234" + d.replace(/^0/, "");
};

/* ---------- Resend ---------- */

export const sendEmail = (key: string, payload: Record<string, unknown>, idem: string) =>
  fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json", "idempotency-key": idem },
    body: JSON.stringify(payload),
  }).then(async (r) => {
    if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
  });

/* ---------- Signed "Mark as paid" links ----------
   The order is packed into the link and signed with a key derived from the
   Resend API key, so only links this server made are accepted and nobody
   can change the order or the amount. No database needed. */

const b64url = (bytes: Uint8Array) => {
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const fromB64url = (s: string) => {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};

const hmacKey = (secret: string) =>
  crypto.subtle.importKey("raw", new TextEncoder().encode(`superb-naturals:paid-link:${secret}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

export async function signOrder(o: Order, secret: string) {
  const body = b64url(new TextEncoder().encode(JSON.stringify(o)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(secret), new TextEncoder().encode(body)));
  return `${body}.${b64url(sig)}`;
}

export async function verifyOrder(token: string, secret: string): Promise<Order | null> {
  if (typeof token !== "string" || token.length > 8000) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await hmacKey(secret), fromB64url(sig), new TextEncoder().encode(body));
    if (!ok) return null;
    const o = JSON.parse(new TextDecoder().decode(fromB64url(body))) as Order;
    return o && typeof o.ref === "string" && Array.isArray(o.lines) ? o : null;
  } catch {
    return null;
  }
}

/* ---------- Email and page building blocks ---------- */

export const C = { ink: "#1a2a20", stone: "#5f6b63", leaf: "#1e6b3e", leafSoft: "#ddefd9", blush: "#e0457b", cream: "#fbf6ee", paper: "#fffdf9" };

export const shell = (title: string, inner: string) => `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${esc(title)}</title></head>
<body style="margin:0;background:${C.cream};font-family:Arial,Helvetica,sans-serif;color:${C.ink};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cream};padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${C.paper};border-radius:16px;overflow:hidden;">
<tr><td style="background:${C.leaf};padding:20px 28px;color:#ffffff;font-size:20px;font-weight:bold;letter-spacing:0.3px;">Superb Naturals</td></tr>
<tr><td style="padding:28px;">${inner}</td></tr>
</table>
<p style="font-size:12px;color:${C.stone};margin:16px 0 0;">superbnaturals.com.ng</p>
</td></tr></table>
</body></html>`;

export const row = (label: string, value: string) =>
  `<tr><td valign="top" style="padding:6px 12px 6px 0;color:${C.stone};font-size:14px;white-space:nowrap;">${label}</td><td style="padding:6px 0;font-size:15px;">${value}</td></tr>`;

export const button = (href: string, label: string) =>
  `<a href="${esc(href)}" style="display:inline-block;background:${C.leaf};color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 22px;border-radius:999px;">${label}</a>`;

export const buttonAlt = (href: string, label: string) =>
  `<a href="${esc(href)}" style="display:inline-block;background:#ffffff;color:${C.blush};text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:999px;border:2px solid ${C.blush};">${label}</a>`;

export const itemsTable = (o: Order, totalLabel = o.totalText) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:15px;">
<tr><th align="left" style="padding:8px 0;border-bottom:2px solid ${C.leafSoft};color:${C.stone};font-size:12px;text-transform:uppercase;">Product</th>
<th align="center" style="padding:8px 0;border-bottom:2px solid ${C.leafSoft};color:${C.stone};font-size:12px;text-transform:uppercase;">Qty</th>
<th align="right" style="padding:8px 0;border-bottom:2px solid ${C.leafSoft};color:${C.stone};font-size:12px;text-transform:uppercase;">Amount</th></tr>
${o.lines
  .map(
    (l) => `<tr><td style="padding:10px 0;border-bottom:1px solid ${C.leafSoft};">${esc(l.label)}<br><span style="color:${C.stone};font-size:13px;">${naira(l.price)} each</span></td>
<td align="center" style="padding:10px 0;border-bottom:1px solid ${C.leafSoft};">${l.qty}</td>
<td align="right" style="padding:10px 0;border-bottom:1px solid ${C.leafSoft};">${naira(l.price * l.qty)}</td></tr>`,
  )
  .join("")}
<tr><td colspan="2" style="padding:10px 0 4px;">Products</td><td align="right" style="padding:10px 0 4px;">${naira(o.products)}</td></tr>
<tr><td colspan="2" style="padding:4px 0;">Delivery (${esc(o.zone)})</td><td align="right" style="padding:4px 0;">${o.fee !== null ? naira(o.fee) : "To be quoted"}</td></tr>
<tr><td colspan="2" style="padding:10px 0;font-size:18px;font-weight:bold;border-top:2px solid ${C.leafSoft};">Total</td><td align="right" style="padding:10px 0;font-size:18px;font-weight:bold;border-top:2px solid ${C.leafSoft};">${esc(totalLabel)}</td></tr>
</table>`;

export const lineText = (o: Order) => o.lines.map((l) => `${l.qty} x ${l.label} = ${naira(l.price * l.qty)}`);
