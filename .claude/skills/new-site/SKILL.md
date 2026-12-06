---
name: new-site
description: Use when Fera says "new site", "new website" or pastes a client's details (WhatsApp answers, application, photos, logo) to start a Fera's Studio client website or demo. Runs the full studio workflow from brief to preview link, PR and client message, using Taste Skill, Impeccable and ui-libraries.
---

# New client site, the Fera's Studio way

Fera pastes whatever the client sent. Turn it into a finished, shareable demo with as little back-and-forth as possible. Work through the steps in order and keep a task list so she can see progress.

## Ground rules (always)

- **Never invent content.** No made-up products, prices, reviews, testimonials, stats, hours or client logos. Missing content becomes a clearly marked placeholder and goes on the "still needed" list.
- **Always a Home link** in the nav.
- **Icons, never emoji**, on the site (Lucide or hand-drawn SVG).
- **Open Call clients get the free site only.** No paid integrations, no booking systems with admins, no upsells in messages. Features stay simple: forms and orders go to WhatsApp. Paid clients get what was agreed, nothing extra unasked.
- **Security:** no API keys in code, admin panels behind login, bank details only where the client asked for them.
- **No em dashes** in copy or messages. Plain, warm, brief English.
- **Mobile first.** Most visitors are on phones in Nigeria and Benin.
- **Privacy:** don't name a client publicly (portfolio, posts) until Fera says so.

## 1. Brief

From what Fera pasted, write `demos/<slug>/BRIEF.md`:
- Business, what they sell or do, who for, where (country, city, areas served)
- Open Call (free) or paid, and the agreed scope
- Contacts: WhatsApp number (country code first, no +), email, socials
- How customers order or book, and how they pay
- Products or services with real prices, if given
- Brand assets received: logo, colours, photos, videos
- References the client likes
- **Still needed** list: every gap, written as questions Fera can send

If the gaps block the build (no idea what they sell, no contact), stop here: give Fera the "still needed" questions as a casual WhatsApp message and wait. Otherwise carry on with placeholders.

## 2. Research and direction

- Look at real sites globally in the same field (land-book, Godly, SiteInspire, Awwwards; see the ui-libraries skill). Pick the 2 or 3 best features worth borrowing in spirit.
- Use the design-taste-frontend (Taste Skill) palette and font libraries to choose a direction. If the client has brand colours, build around them.
- Write `demos/<slug>/DESIGN.md`: colours with roles, fonts, type scale, spacing, radius, components, imagery. Check text contrast (4.5:1 body, 3:1 large).
- Avoid generic AI looks: no purple gradients by habit, no three identical cards, no glassmorphism everywhere, no emoji.

## 3. Build

Copy the structure of an existing demo (e.g. `demos/bizqueen-cleaning`) into `demos/<slug>`:
- Vite + React + TypeScript + Tailwind v4, fonts from Fontsource, content in `src/content.ts`, icons in `src/icons.tsx`
- `Watermark.tsx` on by default; `build:clean` (VITE_NO_WATERMARK=1) for launch
- `index.html`: `<meta name="robots" content="noindex, nofollow">`, title, description, Open Graph tags, favicon from the client's logo
- `vite.config.ts` base `/demos/<slug>/`
- `package.json` scripts: `dev`, `build`, `build:clean`, `publish-demo` (build and copy `dist` to `../../public/demos/<slug>`)
- Add the two rewrites for `/demos/<slug>` and `/demos/<slug>/:path*` to root `vercel.json`, before the catch-all
- `public/og.jpg`: 1200x630 JPG **under 300KB** (WhatsApp won't show bigger previews)

Follow Taste Skill for the build. Pull one or two pieces from the ui-libraries list where they help, restyled to DESIGN.md. Sections line up: side-by-side blocks start and end on the same line.

## 4. Check before Fera sees it

- Screenshot with Playwright at 390px and 1440px wide, full page. Look at every screenshot.
- Run Impeccable's critique and audit passes, and the audit-suite web-design-guidelines. Fix what they find.
- Check: Home link, every WhatsApp link opens the right number with a prefilled message, no emoji, no placeholder text left unmarked, no em dashes, reduced-motion fallback, nothing overflows on mobile, nav highlights the right section.

## 5. Ship

- `npm run publish-demo` inside the demo folder
- Branch `feat/<slug>-demo`, commit with the session trailer, push with `git -c push.negotiate=true push`, open the PR with `gh api`
- **Merge only when Fera says "merge".** Vercel preview links need her login, so the shareable link is `https://ferasstudio.vercel.app/demos/<slug>/` after merge
- Open Call clients: make the card image `public/open-call/<slug>.jpg` (under 300KB) for the back office's "The five spots" tab

## 6. Hand back to Fera

Reply briefly with:
1. What was built and the direction chosen (one or two lines)
2. The PR number, and the live link it will have after merge
3. Anything left as a placeholder
4. A casual WhatsApp message for the client: the link, a deadline for their answers, and only the "still needed" questions (don't re-ask what they already gave, like their number)
