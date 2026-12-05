# ALERT NG demo (DAMSTECHNOLOGIES)

Open Call build by Fera's Studio. Served at /demos/alert-ng/.

- Copy lives in `src/content.ts`, kept inside the client brief's limits (no live service, no police or government links, no numbers, no launch date, no tech details).
- Contact email and company link: `CONTACT_EMAIL`, `COMPANY_URL` in `src/content.ts`.
- `npm run publish-demo` builds into `public/demos/alert-ng`. `npm run build:clean` builds without the demo watermark.
- `node scripts/nigeria.mjs` regenerates the Nigeria dot map from Natural Earth data.

## Connecting the waitlist (free, data stays with the client)

Sign-up is two steps: the email is saved first, then name and state are added to the same row.

1. The client creates a Google Sheet in alertnigeria.ng@gmail.com with headers
   `Time, Email, Name, State, Country, Consent, Source, Updated` and shares it (Editor) with Fera.
2. In the Sheet: Extensions > Apps Script, paste the script below, Deploy > New deployment > Web app,
   execute as Me, access Anyone. No passwords are exchanged.
3. Build with `VITE_WAITLIST_URL=<web app URL>`.

```js
function doPost(e) {
  const p = e.parameter
  const email = String(p.email || '').trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ContentService.createTextOutput('bad')
  const lock = LockService.getScriptLock(); lock.waitLock(5000)
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  const emails = sheet.getLastRow() > 1 ? sheet.getRange(2, 2, sheet.getLastRow() - 1).getValues().flat() : []
  const i = emails.indexOf(email)
  const clip = (v, n) => String(v || '').slice(0, n)
  if (i === -1) {
    sheet.appendRow([new Date(), email, clip(p.name, 120), clip(p.state, 40), clip(p.country || 'Nigeria', 40), p.consent, clip(p.source, 200), ''])
  } else {
    const row = i + 2
    if (p.name) sheet.getRange(row, 3).setValue(clip(p.name, 120))
    if (p.state) sheet.getRange(row, 4).setValue(clip(p.state, 40))
    sheet.getRange(row, 8).setValue(new Date())
  }
  lock.releaseLock()
  return ContentService.createTextOutput('ok')
}
```

## Launching on its own Vercel address

Create a separate Vercel project named `alertng` (gives alertng.vercel.app) with root directory
`demos/alert-ng`, build command `VITE_BASE=/ VITE_NO_WATERMARK=1 npm run build`, output `dist`,
and set `VITE_WAITLIST_URL`. Then update the og:image URL in index.html.
