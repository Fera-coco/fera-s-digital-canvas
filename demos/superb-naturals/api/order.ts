/*
  Order emails for Superb Naturals.

  The shop page posts the order here after the customer taps "Place order".
  This function runs on Vercel's servers, so the Resend API key never reaches
  the browser. Prices and delivery fees are worked out again here from the
  product list, so a changed price in the browser can't change the email.

  Sends two emails through Resend:
    1. To the owner:    "New order SN-XXXXX | ₦12,500" with every detail.
    2. To the customer: a confirmation with their order summary and how to pay
                        (only when they gave an email address).

  Environment variables (Vercel > superb-naturals > Settings > Environment Variables):
    RESEND_API_KEY      the Resend API key (secret, server only)
    ORDER_OWNER_EMAIL   where new orders go, e.g. the owner's Gmail
    ORDER_FROM_EMAIL    optional, defaults to "Superb Naturals <orders@superbnaturals.com.ng>"
*/
import { fromKey, WHATSAPP } from "../src/data/products";
import { BANK, zoneById } from "../src/data/delivery";
import { C, DEFAULT_FROM, button, esc, itemsTable, lagosTime, lineText, naira, row, sendEmail, shell, signOrder, waNumber, type Line, type Order } from "./_shared";

export const config = { runtime: "edge" };

const REF = /^SN-[A-Z0-9]{5,8}$/;
const PHONE = /^(\+?234|0)[789][01]\d{8}$/;
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;

const reply = (status: number, body: Record<string, unknown> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });



/* Plain text from the form: trimmed, single-spaced, capped. */
const clean = (v: unknown, max: number) =>
  // oxlint-disable-next-line no-control-regex
  typeof v === "string" ? v.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").replace(/[ \t]+/g, " ").trim().slice(0, max) : "";



export default async function handler(req: Request) {
  if (req.method !== "POST") return reply(405, { error: "method" });

  // Only the shop's own pages may call this.
  const origin = req.headers.get("origin");
  if (!origin) return reply(403, { error: "origin" });
  try {
    if (new URL(origin).host !== new URL(req.url).host) return reply(403, { error: "origin" });
  } catch {
    return reply(403, { error: "origin" });
  }

  const key = process.env.RESEND_API_KEY;
  const owner = process.env.ORDER_OWNER_EMAIL;
  const from = process.env.ORDER_FROM_EMAIL || DEFAULT_FROM;
  if (!key || !owner) return reply(503, { error: "not-configured" });

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 6000) return reply(413, { error: "too-large" });
    body = JSON.parse(text);
  } catch {
    return reply(400, { error: "json" });
  }

  // Hidden form field. People never fill it in; spam bots do.
  if (clean(body.website, 100)) return reply(200, { ok: true });

  const ref = clean(body.ref, 12);
  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const email = clean(body.email, 120).toLowerCase();
  const area = clean(body.area, 80);
  const address = clean(body.address, 300);
  const note = clean(body.note, 300);
  const zone = zoneById(clean(body.zone, 40));

  if (!REF.test(ref) || name.length < 2 || !PHONE.test(phone.replace(/[\s-]/g, "")) || !zone || area.length < 2 || address.length < 8)
    return reply(400, { error: "fields" });
  if (email && !EMAIL.test(email)) return reply(400, { error: "email" });

  if (!Array.isArray(body.lines) || !body.lines.length || body.lines.length > 30) return reply(400, { error: "lines" });
  const lines: Line[] = [];
  for (const raw of body.lines as unknown[]) {
    const l = raw as { slug?: unknown; qty?: unknown };
    const item = typeof l?.slug === "string" ? fromKey(l.slug) : null;
    const qty = Number(l?.qty);
    if (!item || !Number.isInteger(qty) || qty < 1 || qty > 20) return reply(400, { error: "lines" });
    lines.push({ label: item.label, qty, price: item.price });
  }

  const products = lines.reduce((t, l) => t + l.price * l.qty, 0);
  const fee = zone.fee;
  const total = products + (fee ?? 0);
  const totalText = naira(total) + (fee === null ? " + delivery" : "");
  const when = lagosTime(new Date());
  const order: Order = { ref, name, phone, email, area, address, note, zone: zone.label, fee, lines, products, total, totalText, when };
  const paidLink = `${new URL(req.url).origin}/api/paid?t=${await signOrder(order, key)}`;

  const send = (payload: Record<string, unknown>, idem: string) => sendEmail(key, payload, idem);

  const jobs: Promise<void>[] = [
    send(
      {
        from,
        to: [owner],
        ...(email ? { reply_to: email } : {}),
        subject: `New order ${ref} | ${totalText}`,
        html: ownerHtml(order, paidLink),
        text: ownerText(order, paidLink),
      },
      `order-${ref}-owner`,
    ),
  ];
  if (email)
    jobs.push(
      send(
        {
          from,
          to: [email],
          reply_to: owner,
          subject: `Your Superb Naturals order ${ref}`,
          html: customerHtml(order),
          text: customerText(order),
        },
        `order-${ref}-customer`,
      ),
    );

  const results = await Promise.allSettled(jobs);
  const failed = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failed.forEach((f) => console.error(`order ${ref}:`, f.reason));
  if (results[0].status === "rejected") return reply(502, { error: "owner-email" });
  return reply(200, { ok: true, customerEmail: email ? results[1].status === "fulfilled" : null });
}

/* ---------- Email content ---------- */

function ownerHtml(o: Order, paidLink: string) {
  const wa = `https://wa.me/${waNumber(o.phone)}?text=${encodeURIComponent(`Hello ${o.name.split(" ")[0]}, thank you for your Superb Naturals order ${o.ref}.`)}`;
  return shell(
    `New order ${o.ref}`,
    `<p style="margin:0;color:${C.blush};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">New order</p>
<h1 style="margin:6px 0 4px;font-size:28px;">${esc(o.ref)} · ${esc(o.totalText)}</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:14px;">Placed ${esc(o.when)} (Lagos time). Payment is not confirmed yet: wait for the customer's proof on WhatsApp.</p>
<h2 style="font-size:16px;margin:0 0 8px;">Customer</h2>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
${row("Name", esc(o.name))}
${row("Phone", `<a href="tel:${esc(o.phone.replace(/\s/g, ""))}" style="color:${C.leaf};">${esc(o.phone)}</a> · <a href="${esc(wa)}" style="color:${C.leaf};">WhatsApp</a>`)}
${o.email ? row("Email", `<a href="mailto:${esc(o.email)}" style="color:${C.leaf};">${esc(o.email)}</a>`) : ""}
${row("Deliver to", `${esc(o.address)}<br>${esc(o.area)} · ${esc(o.zone)}`)}
${o.note ? row("Note", esc(o.note)) : ""}
${row("Order time", esc(o.when))}
</table>
<h2 style="font-size:16px;margin:0 0 4px;">Order</h2>
${itemsTable(o)}
<div style="margin:28px 0 0;padding:20px;border-radius:12px;background:${C.leafSoft};text-align:center;">
${button(paidLink, "Mark as paid")}
<p style="margin:12px 0 0;font-size:13px;color:${C.stone};">Tap this once the customer's proof of payment arrives on WhatsApp. You'll get a "Paid ${esc(o.ref)}" email to keep.</p>
</div>`,
  );
}

function ownerText(o: Order, paidLink: string) {
  return [
    `New order ${o.ref} | ${o.totalText}`,
    `Placed ${o.when} (Lagos time). Payment not confirmed yet.`,
    "",
    `Name: ${o.name}`,
    `Phone: ${o.phone}`,
    o.email ? `Email: ${o.email}` : "",
    `Deliver to: ${o.address}, ${o.area} (${o.zone})`,
    o.note ? `Note: ${o.note}` : "",
    "",
    ...lineText(o),
    `Products: ${naira(o.products)}`,
    `Delivery (${o.zone}): ${o.fee !== null ? naira(o.fee) : "to be quoted"}`,
    `Total: ${o.totalText}`,
    "",
    `Mark as paid (after the proof of payment arrives): ${paidLink}`,
  ]
    .filter((x, i, a) => x !== "" || a[i - 1] !== "")
    .join("\n");
}

function proofLink(o: Order) {
  const msg = `Hello Superb Naturals, I placed order ${o.ref}. Total: ${o.totalText}. Here is my proof of payment:`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

function customerHtml(o: Order) {
  const first = o.name.split(" ")[0];
  return shell(
    `Your order ${o.ref}`,
    `<h1 style="margin:0 0 6px;font-size:26px;">Thank you, ${esc(first)}!</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:15px;">We've received your order. Your order number is <strong style="color:${C.ink};">${esc(o.ref)}</strong>.</p>
${itemsTable(o)}
<div style="margin:24px 0 0;padding:18px;border-radius:12px;background:${C.leafSoft};">
<p style="margin:0 0 8px;font-weight:bold;">How to pay</p>
<p style="margin:0 0 12px;font-size:14px;color:${C.stone};">${
      o.fee !== null
        ? `Transfer ${naira(o.total)} to:`
        : `Transfer ${naira(o.products)} for your products to the account below. Your delivery fee to ${esc(o.zone)} will be quoted on WhatsApp.`
    }</p>
<table role="presentation" cellpadding="0" cellspacing="0">
${row("Bank", esc(BANK.bank))}
${row("Account name", esc(BANK.name))}
${row("Account number", `<strong>${esc(BANK.number)}</strong>`)}
${row("Narration", esc(o.ref))}
</table>
</div>
<p style="margin:20px 0 12px;font-size:15px;">Then send a screenshot of your transfer on WhatsApp so we can confirm it.</p>
${button(proofLink(o), "Send proof on WhatsApp")}
<p style="margin:20px 0 0;font-size:14px;color:${C.stone};">Delivering to: ${esc(o.address)}, ${esc(o.area)}.<br>Orders are dispatched within 2–3 days after payment is confirmed. Questions? Just reply to this email.</p>`,
  );
}

function customerText(o: Order) {
  return [
    `Thank you, ${o.name.split(" ")[0]}! We've received your Superb Naturals order ${o.ref}.`,
    "",
    ...lineText(o),
    `Products: ${naira(o.products)}`,
    `Delivery (${o.zone}): ${o.fee !== null ? naira(o.fee) : "to be quoted on WhatsApp"}`,
    `Total: ${o.totalText}`,
    "",
    `Pay by bank transfer: ${BANK.bank}, ${BANK.name}, ${BANK.number}. Narration: ${o.ref}`,
    `Then send your proof of payment on WhatsApp: ${proofLink(o)}`,
    "",
    `Delivering to: ${o.address}, ${o.area}.`,
    "Orders are dispatched within 2–3 days after payment is confirmed. Questions? Just reply to this email.",
  ].join("\n");
}
