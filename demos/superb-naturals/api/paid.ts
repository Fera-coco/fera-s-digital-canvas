/*
  Order tracking buttons for Superb Naturals, with no admin panel or database.

    New order email   -> Mark as paid
    Paid email        -> Out for delivery   |  Reverse payment
    Dispatched email  -> Reverse payment (in case the bank reverses it later)

  GET  /api/paid?a=<action>&t=<token>  shows the order and a confirm button.
       Opening the link changes nothing, because email apps sometimes open
       links on their own to scan them.
  POST /api/paid  (the confirm button) sends the emails for that step:
    paid        owner "Paid SN-XXXXXX | ₦9,500", customer "Payment confirmed"
    dispatched  owner "Dispatched SN-XXXXXX | ₦9,500", customer "On its way"
    reversed    owner "Reversed SN-XXXXXX | ₦9,500 · reason" (customer is
                not emailed; the owner sorts out refunds herself)

  The token is the order, signed by this server (see _shared.ts), so links
  can't be forged or edited. Dispatch and reversal links are only made after
  payment is confirmed, and carry the amount she received.
*/
import {
  C,
  DEFAULT_FROM,
  button,
  buttonAlt,
  esc,
  itemsTable,
  lagosTime,
  lineText,
  naira,
  row,
  sendEmail,
  shell,
  signOrder,
  verifyOrder,
  waNumber,
  type Order,
} from "./_shared";

export const config = { runtime: "edge" };

type Action = "paid" | "dispatched" | "reversed";
const ACTIONS: Action[] = ["paid", "dispatched", "reversed"];

const REASONS = ["Bank reversed the payment", "Customer asked for a refund", "Problem with the order", "Other"];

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

const kicker = (text: string, color: string) =>
  `<p style="margin:0;color:${color};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">${text}</p>`;

const field = (label: string, input: string) => `<label style="display:block;font-size:14px;font-weight:bold;margin:0 0 6px;">${label}</label>${input}`;

const inputStyle = `width:100%;box-sizing:border-box;padding:12px 14px;font-size:16px;border:1px solid ${C.stone};border-radius:10px;margin:0 0 16px;background:#ffffff;color:${C.ink};font-family:inherit;`;

const submit = (label: string, color = C.leaf) =>
  `<button type="submit" style="width:100%;background:${color};color:#ffffff;border:0;font-weight:bold;font-size:16px;padding:15px 22px;border-radius:999px;cursor:pointer;">${label}</button>`;

const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

const customerBlock = (o: Order) => `
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
${row("Name", esc(o.name))}
${row("Phone", `${esc(o.phone)} · <a href="https://wa.me/${waNumber(o.phone)}" style="color:${C.leaf};">WhatsApp</a>`)}
${o.email ? row("Email", esc(o.email)) : ""}
${row("Deliver to", `${esc(o.address)}<br>${esc(o.area)} · ${esc(o.zone)}`)}
${o.note ? row("Note", esc(o.note)) : ""}
${row("Ordered", esc(o.when))}
${o.paid !== undefined ? row("Paid", `<strong>${naira(o.paid)}</strong>`) : ""}
</table>`;

const totalLabel = (o: Order) => (o.fee === null && o.paid !== undefined ? `${naira(o.paid)} paid` : o.totalText);

const textBlock = (lines: string[]) => lines.filter((x, i, arr) => x !== "" || arr[i - 1] !== "").join("\n");

export default async function handler(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const owner = process.env.ORDER_OWNER_EMAIL;
  const from = process.env.ORDER_FROM_EMAIL || DEFAULT_FROM;
  if (!key || !owner) return problem(503, "Order emails aren't set up on this site yet.");

  const url = new URL(req.url);
  const self = (a: Action, token: string) => `${url.origin}/api/paid?a=${a}&t=${token}`;

  /* ---------- Confirm pages ---------- */
  if (req.method === "GET") {
    const a = (url.searchParams.get("a") || "paid") as Action;
    const t = url.searchParams.get("t") ?? "";
    const o = await verifyOrder(t, key);
    if (!ACTIONS.includes(a) || !o) return problem(400, "This link isn't valid. Open it from the order email again.");
    if (a !== "paid" && o.paid === undefined) return problem(400, "Confirm the payment first, then use the buttons in the Paid email.");

    const head = `<h1 style="margin:6px 0 16px;font-size:26px;">${esc(o.ref)} · ${o.paid !== undefined ? naira(o.paid) : esc(o.totalText)}</h1>`;
    const hidden = `<input type="hidden" name="a" value="${a}"><input type="hidden" name="t" value="${esc(t)}">`;

    if (a === "paid") {
      const quoted = o.fee === null;
      return page(
        200,
        `Confirm payment ${o.ref}`,
        `${kicker("Confirm payment", C.blush)}${head}${customerBlock(o)}${itemsTable(o)}
<form method="post" action="/api/paid" style="margin:24px 0 0;">${hidden}
${quoted ? field("Amount received, with delivery (₦)", `<input name="amount" inputmode="numeric" required value="${o.products}" style="${inputStyle}">`) : ""}
${submit(quoted ? "Yes, I've received it" : `Yes, I've received ${naira(o.total)}`)}
</form>
<p style="margin:14px 0 0;font-size:13px;color:${C.stone};text-align:center;">Only confirm once the money is in your account.</p>`,
      );
    }

    if (a === "dispatched") {
      return page(
        200,
        `Out for delivery ${o.ref}`,
        `${kicker("Out for delivery", C.leaf)}${head}${customerBlock(o)}
<form method="post" action="/api/paid" style="margin:8px 0 0;">${hidden}
${field("Note for the customer (optional)", `<input name="note" maxlength="200" placeholder="e.g. Sent with GIG Logistics, waybill 12345" style="${inputStyle}">`)}
${submit("Mark as out for delivery")}
</form>
<p style="margin:14px 0 0;font-size:13px;color:${C.stone};text-align:center;">${o.email ? "The customer gets an email saying their order is on its way." : "This customer didn't give an email, so let them know on WhatsApp."}</p>`,
      );
    }

    return page(
      200,
      `Reverse payment ${o.ref}`,
      `${kicker("Reverse payment", C.blush)}${head}${customerBlock(o)}
<form method="post" action="/api/paid" style="margin:8px 0 0;">${hidden}
${field("What happened?", `<select name="reason" required style="${inputStyle}">${REASONS.map((r) => `<option>${esc(r)}</option>`).join("")}</select>`)}
${field("Details (optional)", `<input name="details" maxlength="200" placeholder="e.g. Refunded on 20 Dec" style="${inputStyle}">`)}
${submit("Mark payment as reversed", C.blush)}
</form>
<p style="margin:14px 0 0;font-size:13px;color:${C.stone};text-align:center;">The customer is not emailed. You'll get a "Reversed ${esc(o.ref)}" email for your records.</p>`,
    );
  }

  /* ---------- Confirmed actions ---------- */
  if (req.method !== "POST") return problem(405, "This page only works from the order email.");

  const origin = req.headers.get("origin");
  if (origin && origin !== "null") {
    try {
      if (new URL(origin).host !== url.host) return problem(403, "Please use the button in the order email.");
    } catch {
      return problem(403, "Please use the button in the order email.");
    }
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return problem(400, "Please use the button in the order email.");
  }
  const a = (String(form.get("a") ?? "") || "paid") as Action;
  const token = String(form.get("t") ?? "");
  const o = await verifyOrder(token, key);
  if (!ACTIONS.includes(a) || !o) return problem(400, "This link isn't valid. Open it from the order email again.");
  if (a !== "paid" && o.paid === undefined) return problem(400, "Confirm the payment first, then use the buttons in the Paid email.");

  const at = lagosTime(new Date());
  const ownerTo = { from, to: [owner], ...(o.email ? { reply_to: o.email } : {}) };
  const messageBtn = button(`https://wa.me/${waNumber(o.phone)}`, "Message the customer");

  /* ----- Paid ----- */
  if (a === "paid") {
    let paid = o.total;
    if (o.fee === null) {
      const n = Number(String(form.get("amount") ?? "").replace(/[₦,\s]/g, ""));
      if (!Number.isInteger(n) || n < 100 || n > 5_000_000) return problem(400, "Go back and enter the amount you received, in naira, e.g. 12500.");
      paid = n;
    }
    const po: Order = { ...o, paid };
    const next = await signOrder(po, key);
    const paidText = naira(paid);

    const ownerJob = sendEmail(
      key,
      {
        ...ownerTo,
        subject: `Paid ${o.ref} | ${paidText}`,
        html: shell(
          `Paid ${o.ref}`,
          `${kicker("Payment confirmed", C.leaf)}
<h1 style="margin:6px 0 4px;font-size:28px;">${esc(o.ref)} · ${paidText}</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:14px;">You confirmed this payment on ${esc(at)} (Lagos time).</p>
${customerBlock(po)}
${itemsTable(po, totalLabel(po))}
<div style="margin:28px 0 0;padding:20px;border-radius:12px;background:${C.leafSoft};text-align:center;">
<p style="margin:0 0 14px;font-weight:bold;">What's next for this order?</p>
${button(self("dispatched", next), "Out for delivery")}
<div style="height:12px;"></div>
${buttonAlt(self("reversed", next), "Reverse payment")}
<p style="margin:14px 0 0;font-size:13px;color:${C.stone};">Tap "Out for delivery" when you send it out. Use "Reverse payment" if the bank reverses it, the customer wants a refund, or something's wrong with the order.</p>
</div>`,
        ),
        text: textBlock([
          `Paid ${o.ref} | ${paidText}`,
          `Payment confirmed ${at} (Lagos time).`,
          "",
          `Name: ${o.name}`,
          `Phone: ${o.phone}`,
          `Deliver to: ${o.address}, ${o.area} (${o.zone})`,
          "",
          ...lineText(o),
          `Paid: ${paidText}`,
          "",
          `Out for delivery: ${self("dispatched", next)}`,
          `Reverse payment: ${self("reversed", next)}`,
        ]),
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
${itemsTable(po, totalLabel(po))}
<p style="margin:20px 0 0;font-size:14px;color:${C.stone};">Delivering to: ${esc(o.address)}, ${esc(o.area)}. Questions? Just reply to this email.</p>`,
            ),
            text: textBlock([
              `Payment received! We've confirmed ${paidText} for your Superb Naturals order ${o.ref}.`,
              "It will be dispatched within 2–3 days.",
              "",
              ...lineText(o),
              "",
              `Delivering to: ${o.address}, ${o.area}. Questions? Just reply to this email.`,
            ]),
          },
          `paid-${o.ref}-customer`,
        )
      : null;

    const failed = await settle(o.ref, "paid", ownerJob, customerJob);
    if (failed) return failed;
    return page(
      200,
      `Paid ${o.ref}`,
      `${kicker("Done", C.leaf)}
<h1 style="margin:6px 0 8px;font-size:26px;">${esc(o.ref)} is marked as paid</h1>
<p style="margin:0 0 16px;color:${C.stone};font-size:15px;">A "Paid ${esc(o.ref)} | ${paidText}" email is on its way to your inbox.${o.email ? " The customer has been told their payment is confirmed." : ""}</p>
<p style="margin:0 0 20px;font-size:14px;color:${C.stone};">When you send the order out, open that Paid email and tap <strong style="color:${C.ink};">Out for delivery</strong>.</p>
${messageBtn}`,
    );
  }

  const amount = naira(o.paid!);

  /* ----- Out for delivery ----- */
  if (a === "dispatched") {
    const note = clean(form.get("note"), 200);
    const ownerJob = sendEmail(
      key,
      {
        ...ownerTo,
        subject: `Dispatched ${o.ref} | ${amount}`,
        html: shell(
          `Dispatched ${o.ref}`,
          `${kicker("Out for delivery", C.leaf)}
<h1 style="margin:6px 0 4px;font-size:28px;">${esc(o.ref)} · ${amount}</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:14px;">You marked this order as out for delivery on ${esc(at)} (Lagos time).${o.email ? " The customer has been emailed." : " This customer has no email, so let them know on WhatsApp."}</p>
${note ? `<p style="margin:0 0 16px;font-size:15px;"><strong>Note sent:</strong> ${esc(note)}</p>` : ""}
${customerBlock(o)}
${itemsTable(o, totalLabel(o))}
<div style="margin:28px 0 0;text-align:center;">
${buttonAlt(self("reversed", token), "Reverse payment")}
<p style="margin:10px 0 0;font-size:13px;color:${C.stone};">Only if the bank reverses the payment or the order has to be refunded.</p>
</div>`,
        ),
        text: textBlock([
          `Dispatched ${o.ref} | ${amount}`,
          `Marked out for delivery ${at} (Lagos time).`,
          note ? `Note sent: ${note}` : "",
          "",
          `Name: ${o.name}`,
          `Phone: ${o.phone}`,
          `Deliver to: ${o.address}, ${o.area} (${o.zone})`,
          "",
          ...lineText(o),
          "",
          `Reverse payment: ${self("reversed", token)}`,
        ]),
      },
      `dispatched-${o.ref}-owner`,
    );

    const customerJob = o.email
      ? sendEmail(
          key,
          {
            from,
            to: [o.email],
            reply_to: owner,
            subject: `Your order ${o.ref} is on its way`,
            html: shell(
              `On its way ${o.ref}`,
              `<h1 style="margin:0 0 6px;font-size:26px;">Your order is on its way, ${esc(o.name.split(" ")[0])}!</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:15px;">Order <strong style="color:${C.ink};">${esc(o.ref)}</strong> has been sent out for delivery to ${esc(o.address)}, ${esc(o.area)}.</p>
${note ? `<div style="margin:0 0 20px;padding:16px;border-radius:12px;background:${C.leafSoft};font-size:15px;">${esc(note)}</div>` : ""}
${itemsTable(o, totalLabel(o))}
<p style="margin:20px 0 0;font-size:14px;color:${C.stone};">Please keep your phone close so the rider can reach you. Questions? Just reply to this email.</p>`,
            ),
            text: textBlock([
              `Your Superb Naturals order ${o.ref} is on its way!`,
              `Delivering to: ${o.address}, ${o.area}.`,
              note,
              "",
              ...lineText(o),
              "",
              "Please keep your phone close so the rider can reach you. Questions? Just reply to this email.",
            ]),
          },
          `dispatched-${o.ref}-customer`,
        )
      : null;

    const failed = await settle(o.ref, "dispatched", ownerJob, customerJob);
    if (failed) return failed;
    return page(
      200,
      `Dispatched ${o.ref}`,
      `${kicker("Done", C.leaf)}
<h1 style="margin:6px 0 8px;font-size:26px;">${esc(o.ref)} is out for delivery</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:15px;">A "Dispatched ${esc(o.ref)}" email is on its way to your inbox.${o.email ? " The customer has been told their order is on its way." : " This customer has no email, so let them know on WhatsApp."}</p>
${messageBtn}`,
    );
  }

  /* ----- Reverse payment ----- */
  const reasonRaw = clean(form.get("reason"), 60);
  const reason = REASONS.includes(reasonRaw) ? reasonRaw : "Other";
  const details = clean(form.get("details"), 200);
  const ownerJob = sendEmail(
    key,
    {
      ...ownerTo,
      subject: `Reversed ${o.ref} | ${amount} · ${reason}`,
      html: shell(
        `Reversed ${o.ref}`,
        `${kicker("Payment reversed", C.blush)}
<h1 style="margin:6px 0 4px;font-size:28px;">${esc(o.ref)} · ${amount}</h1>
<p style="margin:0 0 16px;color:${C.stone};font-size:14px;">You marked this payment as reversed on ${esc(at)} (Lagos time). Take ${amount} off your paid total.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:8px;">
${row("Reason", `<strong>${esc(reason)}</strong>`)}
${details ? row("Details", esc(details)) : ""}
</table>
${customerBlock(o)}
${itemsTable(o, totalLabel(o))}`,
      ),
      text: textBlock([
        `Reversed ${o.ref} | ${amount} · ${reason}`,
        `Marked as reversed ${at} (Lagos time). Take ${amount} off your paid total.`,
        details ? `Details: ${details}` : "",
        "",
        `Name: ${o.name}`,
        `Phone: ${o.phone}`,
        "",
        ...lineText(o),
      ]),
    },
    `reversed-${o.ref}-owner`,
  );

  const failed = await settle(o.ref, "reversed", ownerJob, null);
  if (failed) return failed;
  return page(
    200,
    `Reversed ${o.ref}`,
    `${kicker("Done", C.blush)}
<h1 style="margin:6px 0 8px;font-size:26px;">${esc(o.ref)} is marked as reversed</h1>
<p style="margin:0 0 20px;color:${C.stone};font-size:15px;">A "Reversed ${esc(o.ref)} | ${amount}" email is on its way to your inbox for your records. The customer was not emailed.</p>
${messageBtn}`,
  );
}

/* The owner email must go out; a customer email failing is only logged. */
async function settle(ref: string, step: string, ownerJob: Promise<void>, customerJob: Promise<void> | null) {
  const [ownerRes, customerRes] = await Promise.allSettled([ownerJob, customerJob ?? Promise.resolve()]);
  if (customerRes.status === "rejected") console.error(`${step} ${ref} customer:`, customerRes.reason);
  if (ownerRes.status === "rejected") {
    console.error(`${step} ${ref}:`, ownerRes.reason);
    return problem(502, "That couldn't be saved just now. Go back and tap the button again in a minute.");
  }
  return null;
}
