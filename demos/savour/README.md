# Savour | Restaurant

Demo website by Fera's Studio. Vite, React and TypeScript. English with naira, French with CFA.

```
npm install
npm run publish-demo   # builds into public/demos/savour
```

- Menu, prices, trays and delivery areas: `src/content.ts`. The home page, the QR menu and the printed menu all read from it.
- QR codes: `public/qr/<table>.svg` open `/demos/savour/menu?table=<table>`. `0.svg` has no table. Make them again if the address changes.
- Order and WhatsApp number (`STUDIO_WA`): `src/store.tsx`
- Food photos in `public/img` were chosen by Fera for this concept. Replace them with the restaurant's own photos before a real launch.
- Fonts: Lilita One and Nunito (open licence), in `public/fonts`.
