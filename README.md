# Iron Harbor Fitness website

Marketing site plus member area for Iron Harbor Fitness: memberships, class booking, a pick-up shop and a member dashboard.

- **Live preview:** https://shrupan15.github.io/Gym/
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Lucide icons
- **Status:** the full front end is built and tested. Accounts, payments, bookings and orders are **simulated in the browser**, because there is no backend yet. See [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md).

## Demo account

| Email | Password |
|---|---|
| `demo@ironharbor.example` | `Harbor2026!` |

On the log-in page, **Use the demo account** fills these in. The account is created in your browser the first time you use it. Each browser keeps its own data, and clearing site data resets everything.

Test payment cards. Use any future expiry date and any security code, or click a test card on the payment form to fill it in.

| Card number | Result |
|---|---|
| 4242 4242 4242 4242 | Payment succeeds |
| 4000 0000 0000 0002 | Card declined |
| 4000 0000 0000 9995 | Insufficient funds |
| 4000 0000 0000 0119 | Processing error |

The payment form accepts only these four numbers, so a real card can't be used. Card details are never sent anywhere or stored.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. For a production build:

```bash
npm run build && npm start
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run images` | Rebuilds the 480px responsive image variants and `src/config/imageWidths.json`. Run it after adding or replacing files in `public/images` (needs Python 3 with Pillow) |
| `npm run deploy` | Builds the static site and publishes it to GitHub Pages (see below) |

Copy `.env.example` to `.env.local` to override settings. None are required for local development.

## Deploy

### GitHub Pages (current)

```bash
npm run deploy
```

`scripts/deploy-pages.sh` builds a static export with `STATIC_EXPORT=1 PAGES_BASE_PATH=/Gym`. It then commits the `out/` folder to the `gh-pages` branch, and GitHub Pages publishes it within a minute or two. You need push access to the repository.

GitHub Pages serves this project under `/Gym/`, not at a domain root. Because of that, search engines won't read `robots.txt` from there: they only look for it at the root of a domain. The private pages also carry a `noindex` tag, which protects them either way. `robots.txt` and `sitemap.xml` work as intended once the site has its own domain.

### Your own domain or another host

- **Static host** (Netlify, Cloudflare Pages, S3, GitHub Pages with a custom domain): build with `STATIC_EXPORT=1` and leave `PAGES_BASE_PATH` empty. Set `NEXT_PUBLIC_SITE_URL` to the real URL with a trailing slash, then upload `out/`.
- **Vercel or any Node host:** `npm run build && npm start` with `NEXT_PUBLIC_SITE_URL` set. This mode is required once real server features (accounts, payments, email) are added.

## Where things live

| Path | Contents |
|---|---|
| `src/config/site.ts` | Business name, contact details, opening hours, social links, site URL. Values in `[brackets]` are placeholders |
| `src/config/plans.ts` | Membership plans, prices (in cents), comparison table, billing notes |
| `src/config/classes.ts`, `trainers.ts` | Class types and sample trainer profiles |
| `src/config/schedule.ts` | Weekly timetable, gym time zone, booking rules (window, drop-in prices) |
| `src/config/products.ts` | Shop products, variants, stock, tax rate, pick-up settings |
| `src/config/faqs.ts` | FAQ content |
| `src/app/` | Pages (one folder per route) plus `sitemap.ts` and `robots.ts` |
| `src/components/` | UI components grouped by area |
| `src/lib/auth`, `membership`, `booking`, `shop` | Simulated services. Replace these with real API calls when a backend exists |
| `src/app/globals.css` | Design tokens (colors, fonts) and global styles |
| `public/images`, `public/video` | Generated photography and hero video |
| `tests/e2e/` | Browser test scripts ([how to run](tests/e2e/README.md)) |

## Documentation

- [docs/TESTING.md](docs/TESTING.md): test checklist and latest results
- [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md): assumptions made and what is simulated
- [docs/CLIENT-TODO.md](docs/CLIENT-TODO.md): information and assets still needed from the gym
