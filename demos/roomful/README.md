# Roomful | Furniture and home decor

Demo website by Fera's Studio. Vite, React and TypeScript. English with naira, French with CFA.

```
npm install
npm run publish-demo   # builds into public/demos/roomful
```

- Pieces, prices, colours, delivery: `src/content.ts`
- Bag and WhatsApp number (`STUDIO_WA`): `src/store.tsx`
- Every piece is an original 3D render made for this demo. `room-<piece>-<colour>.webp` stands in the room, `<piece>-<colour>.webp` is the shop picture.
- `src/spots.ts` says where each room picture sits. For a real shop, swap in cutouts of its own products.
- Fonts: Hedvig Letters Serif and Albert Sans (both open licence), in `public/fonts`.
