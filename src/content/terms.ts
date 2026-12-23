/*
  The client agreement and refund policy shown on /terms.
  English is the source; French lives in src/i18n/fr.ts like every other string.
  Package prices are read from pricing.ts, so they stay in step with the price list.
  The same text is in the client agreement doc Fera sends to clients: change both together.
*/

export interface TermsSection {
  id: string;
  title: string;
  lead: string;
  points?: string[];
  after?: string;
}

export const TERMS_UPDATED = "19 December 2026";

/** Package names, in the order shown, as named in pricing.ts. */
export const TERMS_PACKAGES = ["Landing page", "Business website", "Online store", "Full store"];

export const termsIntro = [
  "This page explains how Fera's Studio builds your website, what you pay and when, and what happens if plans change. Please read it before you pay your deposit. Paying the deposit means you agree to everything here.",
  "Fera's Studio is run by Segun-Babs Peace Oluwaferanmi and works with clients in Nigeria and Benin Republic. Here, \"I\" and \"the studio\" mean Fera's Studio, and \"you\" means the client.",
];

export const termsPackagesLead =
  "Your package is the one we agree on before work starts. Prices are in naira for Nigeria and in CFA francs for Benin.";

export const termsPackagesAfter =
  "Anything not listed in your package, like extra pages, new features or a business email, is quoted separately before I do it. If a sale or discount price applies, that is the price we agree in writing before you pay.";

export const termsSections: TermsSection[] = [
  {
    id: "payment",
    title: "How payment works",
    lead: "You pay in two parts: half to start and half before your website goes live.",
    points: [
      "Deposit (50%): you pay half of the package price before I start. Work starts only after the deposit reaches me.",
      "Balance (50%): you pay the other half when the website is ready and you have seen it. I launch it on your domain after the balance reaches me.",
      "Example: for a Business website at ₦300,000, you pay ₦150,000 to start and ₦150,000 before launch. In CFA, that is 60,000 F CFA to start and 60,000 F CFA before launch.",
    ],
    after:
      "While the balance is unpaid, you can view your website on a preview link from me, but it is not launched on your domain. Please pay only into the account details I send you directly, and send me proof of payment.",
  },
  {
    id: "revisions",
    title: "Changes and revisions",
    lead: "Your package includes 2 rounds of changes after I show you the design.",
    points: [
      "A round is one list of changes you send me together, for example \"change this colour, move this photo, fix this text\".",
      "Please collect all your changes into one message. Changes sent one by one over many days still count as rounds.",
      "After the 2 rounds, more changes are charged separately. I tell you the price before I make them.",
      "A new feature or new page is not a change. It is extra work, quoted separately.",
    ],
  },
  {
    id: "content",
    title: "Your content and deadlines",
    lead: "I can only build your website with your information: business details, prices, photos, logo, text and anything else I ask for.",
    points: [
      "When we start, I give you a date to send everything. Late content means a late website.",
      "You are responsible for making sure your photos, logo and text are yours to use and are correct.",
      "If I don't hear from you for 30 days in a row, the project closes. Your deposit is not refunded, because work has already started.",
      "If you come back after the project closes, we can continue on a new timeline, depending on my schedule.",
    ],
  },
  {
    id: "domain",
    title: "Domain, hosting and other costs",
    lead: "Your domain (your website address, like yourbusiness.com.ng) is registered in your name, so it always belongs to you.",
    points: [
      "Where your package includes a free domain for the first year, I pay for that first year, but it is still registered in your name. You pay to renew it every year after that.",
      "You pay for anything from other companies that your website needs: domain renewal, paid hosting, payment gateways (like Paystack or Flutterwave), business email, paid plugins, paid tools and their fees.",
      "These costs are not part of my price. Their prices are set by those companies and can change.",
      "Keep your domain and hosting renewed. If they expire, your website goes offline, and I can't stop that.",
    ],
  },
  {
    id: "ownership",
    title: "Who owns the website",
    lead: "The website becomes yours once you have paid in full. Until then, the design and the work belong to the studio.",
    points: [
      "After full payment, I hand over everything you need to run it: access to your domain, hosting and any admin panel.",
      "Tools, code and design pieces I use on many projects stay mine, but you can use them on your website for as long as it runs.",
    ],
  },
  {
    id: "portfolio",
    title: "Showing your website in my portfolio",
    lead: "I can show your finished website on my studio website, my social media and in my pitches to other clients.",
    points: [
      "I never share your private information, passwords, customer details or sales numbers.",
      "Your website carries a small \"Website by Fera's Studio\" link at the bottom, unless we agree otherwise before work starts.",
      "If you need your project kept private, tell me before you pay the deposit.",
    ],
  },
  {
    id: "fixes",
    title: "30 days of free fixes",
    lead: "For 30 days after launch, I fix any mistake that comes from my work, for free.",
    points: [
      "This covers things like a broken link, a button that doesn't work, a page that doesn't display well on phones, or a form that doesn't send.",
      "It does not cover new features, new pages, design changes you now want, or problems caused by someone else editing the website or by another company's service.",
      "After 30 days, fixes and updates are paid. I give you the price before I start.",
    ],
  },
  {
    id: "liability",
    title: "What I'm not responsible for",
    lead: "I build your website with care, but some things are outside my control. I'm not responsible for:",
    points: [
      "Your website going offline because your domain or hosting expired or the hosting company had a problem.",
      "Problems with other companies' services, like payment gateways, WhatsApp, email providers or Google.",
      "Lost sales, lost customers or lost money while your website is down or not working as expected.",
      "Photos, logos or text you gave me that you didn't have the right to use, or that are wrong.",
      "Changes made by you or anyone else after launch, and problems those changes cause.",
      "Hacks or lost access caused by shared or weak passwords.",
      "Where your website shows up on Google. I set it up properly, but no one can promise rankings.",
    ],
    after: "If something does go wrong because of my work, the most I will ever owe you is the amount you paid me for that project.",
  },
];

export const refundLead =
  "Your deposit can be refunded only before work starts. Once I start, the deposit pays for the time already spent on your project.";

export const refundStart = "Work starts when I begin planning or designing your website, which I confirm to you by message.";

export const refundRows: { when: string; then: string }[] = [
  { when: "You cancel before work starts", then: "Full refund of your deposit." },
  { when: "You cancel after work starts", then: "No refund of the deposit. You don't owe the balance, and the website is not launched." },
  { when: "You stop replying for 30 days", then: "The project closes. No refund of the deposit." },
  { when: "You have paid in full and the website is launched", then: "No refund. Mistakes from my work are fixed free for 30 days." },
  { when: "I cancel or can't finish your project", then: "Full refund of anything you paid for work I haven't delivered." },
  { when: "Money paid to other companies (domain, hosting, plugins)", then: "Not refundable by me. Those companies have their own rules." },
];

export const refundAfter = "Refunds go back to the account you paid from, within 7 working days of us agreeing on it.";

export const termsAgreement =
  "By paying the deposit, you agree to this agreement and refund policy. If anything here changes for your project, we agree it in writing (WhatsApp or email is fine) before it applies.";
