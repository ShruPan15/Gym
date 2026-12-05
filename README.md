# Iron Harbor Fitness — website

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons.

**Status:** Phase 1–2 design review — Home page only.

```bash
npm install
npm run dev            # http://localhost:3000
./scripts/build-preview.sh   # static, path-relative export into ./preview
```

- Design tokens: `src/app/globals.css`
- Business info / placeholders: `src/config/site.ts`
- Demo content (plans, classes, trainers, products — prices in cents): `src/config/data.ts`
- Image slots: `ArtFrame` renders an art-directed placeholder until a `src` is supplied
  (final photography to come from Higgsfield). Toggle the photo-direction notes with `site.showAssetNotes`.
- Screenshots for review: `design-review/`
