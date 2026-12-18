/*
  "Mark as paid" for Superb Naturals orders.

  GET  /api/paid?t=...  shows the order with a confirm button. Opening the
                        link changes nothing, because email apps sometimes
                        open links on their own to scan them.
  POST /api/paid        (the confirm button) emails the owner
                        "Paid SN-XXXXXX | ₦9,500" and, if the customer gave
                        an email, a "payment confirmed" note.

  The link carries the order, signed by api/order.ts, so it can't be forged
  or edited. For orders whose delivery fee was quoted on WhatsApp, the owner
  types the amount she actually received.
*/
import { C, DEFAULT_FROM, button, esc, itemsTable, lagosTime, lineText, naira, row, sendEmail, shell, verifyOrder, waNumber, type Order } from "./_shared";

export const config = { runtime: "edge" };

const page = (status: number, title: string, inner: string) =>
  new Response(shell(title, inner), {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
      "referrer-policy": "no-referrer",
      "x-frame-options": "DENY",
    },
  });

const problem = (status: number, msg: string) =>
  page(status, "Superb Naturals", `<h1 style="margin:0 0 8px;font-size:22px;">Something's not right</h1><p style="margin:0;color:${C.stone};font-size:15px;">${msg}</p>`);

const summary = (o: Order) => `
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px;">
${row("Customer", esc(o.name))}
${row("Phone", esc(o.phone))}
${row("Ordered", esc(o.when))}
</table>
${itemsTable(o)}`;

export default async function handler(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const owner = process.env.ORDER_OWNER_EMAIL;
  const from = process.env.ORDER_FROM_EMAIL || DEFAULT_FROM;
  if (!key || !owner) return problem(503, "Order emails aren't set up on this site yet.");

  if (req.method === "GET") {
    const o = await verifyOrder(new URL(req.url).searchParams.get("t") ?? "", key);
    if (!o) return problem(400, "This link isn't valid. Open it from the order email again.");
    const t = new URL(req.url).searchParams.get("t")!;
    const quoted = o.fee === null;
    return page(
      200,
      `Confirm payment ${o.ref}`,
      `<p style="margin:0;color:${C.blush};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">Confirm payment</p>
<h1 style="margin:6px 0 16px;font-size:26px;">${esc(o.ref)} · ${esc(o.totalText)}</h1>
${summary(o)}
<form method="post" action="/api/paid" style="margin:24px 0 0;">
<input type="hidden" name="t" value="${esc(t)}">
${
  quoted
    ? `<label style="display:block;font-size:14px;font-weight:bold;margin:0 0 6px;">Amount received, with delivery (₦)</label>
<input name="amount" inputmode="numeric" required value="${o.products}" style="width:100%;box-sizing:border-box;padding:12px 14px;font-size:17px;border:1px solid ${C.stone};border-radius:10px;margin:0 0 16px;">`
    : ""
}
<button type="submit" style="width:100%;background:${C.leaf};color:#ffffff;border:0;font-weight:bold;font-size:16px;padding:15px 22px;border-radius:999px;cursor:pointer;">${quoted ? "Yes, I've received it" : `Yes, I've received ${naira(o.total)}`}</button>
</form>
<p style="margin:14px 0 0;font-size:13px;color:${C.stone};text-align:center;">Only confirm once the money is in your account.</p>`,
    );
  }

  if (req.method !== "POST") return problem(405, "This page only works from the order email.");

  const origin = req.headers.get("origin");
  if (origin && origin !== "null" && new URL(origin).host !== new URL(req.url).host) return problem(403, "Please confirm from the order email link.");

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return problem(400, "Please confirm from the order email link.");
  }
  const t = String(form.get("t") ?? "");
  const o = await verifyOrder(t, key);
  if (!o) return problem(400, "This link isn't valid. Open it from the order email again.");

  let paid = o.total;
  if (o.fee === null) {
    const n = Number(String(form.get("amount") ?? "").replace(/[₦,\s]/g, ""));
    if (!Number.isInteger(n) || n < 100 || n > 5_000_000) return problem(400, "Go back and enter the amount you received, in naira, e.g. 12500.");
    paid = n;
  }
  const paidText = naira(paid);
  const at = lagosTime(new Date());

  const ownerJob = sendEmail(
    key,
    {
      from,
      to: [owner],
      ...(o.email ? { reply_to: o.email } : {}),
      subject: `Paid ${o.ref} | ${paidText}`,
      html: shell(
        `Paid ${o.ref}`,
        `<p style="margin:0;color:${C.leaf};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">Payment confirmed</p>
<h1 style="margin:6px 0 4px;font-size:28px;">${esc(o.ref)} · ${paidText}</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:14px;">You marked this order as paid on ${esc(at)} (Lagos time). It's ready to dispatch.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
${row("Name", esc(o.name))}
${row("Phone", esc(o.phone))}
${o.email ? row("Email", esc(o.email)) : ""}
${row("Deliver to", `${esc(o.address)}<br>${esc(o.area)} · ${esc(o.zone)}`)}
${o.note ? row("Note", esc(o.note)) : ""}
${row("Ordered", esc(o.when))}
${row("Paid", `<strong>${paidText}</strong>`)}
</table>
${itemsTable(o, o.fee === null ? `${paidText} paid` : o.totalText)}`,
      ),
      text: [
        `Paid ${o.ref} | ${paidText}`,
        `Marked as paid ${at} (Lagos time). Ready to dispatch.`,
        "",
        `Name: ${o.name}`,
        `Phone: ${o.phone}`,
        `Deliver to: ${o.address}, ${o.area} (${o.zone})`,
        "",
        ...lineText(o),
        `Paid: ${paidText}`,
      ].join("\n"),
    },
    `paid-${o.ref}-owner`,
  );

  const customerJob = o.email
    ? sendEmail(
        key,
        {
          from,
          to: [o.email],
          reply_to: owner,
          subject: `Payment confirmed for your order ${o.ref}`,
          html: shell(
            `Payment confirmed ${o.ref}`,
            `<h1 style="margin:0 0 6px;font-size:26px;">Payment received, ${esc(o.name.split(" ")[0])}!</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:15px;">We've confirmed your payment of <strong style="color:${C.ink};">${paidText}</strong> for order <strong style="color:${C.ink};">${esc(o.ref)}</strong>. We're preparing it now and it will be dispatched within 2–3 days.</p>
${itemsTable(o, o.fee === null ? `${paidText} paid` : o.totalText)}
<p style="margin:20px 0 0;font-size:14px;color:${C.stone};">Delivering to: ${esc(o.address)}, ${esc(o.area)}. Questions? Just reply to this email.</p>`,
          ),
          text: [
            `Payment received! We've confirmed ${paidText} for your Superb Naturals order ${o.ref}.`,
            "It will be dispatched within 2–3 days.",
            "",
            ...lineText(o),
            "",
            `Delivering to: ${o.address}, ${o.area}. Questions? Just reply to this email.`,
          ].join("\n"),
        },
        `paid-${o.ref}-customer`,
      )
    : null;

  const [ownerRes, customerRes] = await Promise.allSettled([ownerJob, customerJob ?? Promise.resolve()]);
  if (ownerRes.status === "rejected") {
    console.error(`paid ${o.ref}:`, ownerRes.reason);
    return problem(502, "The payment couldn't be recorded just now. Go back and tap the button again in a minute.");
  }
  if (customerRes.status === "rejected") console.error(`paid ${o.ref} customer:`, customerRes.reason);

  return page(
    200,
    `Paid ${o.ref}`,
    `<p style="margin:0;color:${C.leaf};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">Done</p>
<h1 style="margin:6px 0 8px;font-size:26px;">${esc(o.ref)} is marked as paid</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:15px;">A "Paid ${esc(o.ref)} | ${paidText}" email is on its way to your inbox.${o.email ? " The customer has been told their payment is confirmed." : ""}</p>
<p style="margin:0 0 20px;font-size:14px;color:${C.stone};">To see every paid order, search your email for <strong style="color:${C.ink};">subject:Paid</strong>.</p>
${button(`https://wa.me/${waNumber(o.phone)}`, "Message the customer")}`,
  );
}
