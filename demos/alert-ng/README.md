# ALERT NG demo (DAMSTECHNOLOGIES)

Open Call build by Fera's Studio. Served at /demos/alert-ng/.

- Copy lives in `src/content.ts`, kept inside the client brief's limits (no live service, no police or government links, no numbers, no launch date, no tech details).
- Contact email and company link: `CONTACT_EMAIL`, `COMPANY_URL` in `src/content.ts`.
- `npm run publish-demo` builds into `public/demos/alert-ng`. `npm run build:clean` builds without the demo watermark.
- `node scripts/nigeria.mjs` regenerates the Nigeria dot map from Natural Earth data.

## Connecting the waitlist (free, data stays with the client)

1. In the client's Google account, create a Sheet with headers: `Time, Name, Email, Country, City, Consent, Source`.
2. Extensions > Apps Script, paste the script below, Deploy > New deployment > Web app, execute as Me, access Anyone.
3. Build with `VITE_WAITLIST_URL=<web app URL>`.

```js
function doPost(e) {
  const p = e.parameter
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  const email = String(p.email || '').trim().toLowerCase()
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ContentService.createTextOutput('bad')
  const seen = sheet.getRange(2, 3, Math.max(sheet.getLastRow() - 1, 1)).getValues().flat()
  if (!seen.includes(email)) sheet.appendRow([new Date(), String(p.name).slice(0, 120), email, String(p.country).slice(0, 60), String(p.city || '').slice(0, 80), p.consent, String(p.source || '').slice(0, 200)])
  return ContentService.createTextOutput('ok')
}
```
