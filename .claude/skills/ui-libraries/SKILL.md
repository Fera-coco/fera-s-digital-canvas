---
name: ui-libraries
description: Use when building or polishing any Fera's Studio client site or demo and you want a ready-made animated component (counters, marquees, text effects, hero backgrounds) or layout inspiration. Lists the studio's approved component libraries and inspiration galleries, and the rules for using them.
---

# UI libraries for Fera's Studio builds

These are places to pull ready-made website pieces from, or to look at for ideas. They are not design systems. Each client site still follows its own DESIGN.md, and Taste Skill and Impeccable still decide the overall look.

## Approved sources

| Source | What it is | Use it for | Cost and licence |
|---|---|---|---|
| magicui.design | Animated React + Tailwind components | Number tickers, marquees, text reveals, subtle borders and shine effects | Free, open source (MIT). First choice. |
| ui.aceternity.com | Animated React + Tailwind components with bigger visual effects | One standout hero or section effect | Free components are fine. Pro components are paid, only with Fera's OK. |
| 21st.dev | Community-shared components | A specific piece the others don't have | Varies by author. Check each one's licence and read its code before using. |
| land-book.com | Gallery of real landing pages | Ideas for layout, sections and flow when starting a new site | Inspiration only. Never copy a layout, copy or images. |

scrolltide.co (prompt and template library) is not approved by default. Only use a prompt from it if Fera sends it, after reading it fully. Don't pay for it.

## Rules

1. **Copy the code into the project.** Paste the component into the demo's `src/components/`. Don't add a runtime dependency on the library site. Install only the npm packages it needs (often `motion`), and check they're from npm.
2. **Restyle to the site's tokens.** Swap the library's colours, fonts and radius for the site's DESIGN.md values. It should look like it was built for this brand.
3. **One or two effects per site.** One standout moment (usually the hero) and maybe one smaller detail. Never stack several animated effects in one section.
4. **Fast on phones.** Most visitors are on mobile data in Nigeria and Benin. Avoid heavy WebGL, 3D or shader backgrounds unless the brief is tech or gaming. Test on a 390px screen.
5. **Respect reduced motion.** Every animation needs a `prefers-reduced-motion` fallback that shows the final state.
6. **Icons, not emojis.** Replace any emoji in a copied component with an icon.
7. **Check the licence** for anything from 21st.dev, and note the source in a comment at the top of the file.
8. **Review third-party code** before adding it: no network calls, trackers, `eval` or anything unrelated to the visual.

## Quick picks

- Stats or numbers: Magic UI number ticker
- Logos or client names scrolling: Magic UI marquee
- Headline entrance: Magic UI text animate or blur fade
- Big hero moment (non-tech brand): Aceternity spotlight, or a simple photo-led hero instead
- Starting a new site and stuck on structure: browse land-book.com by industry
