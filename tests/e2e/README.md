# End-to-end checks

Browser tests (Playwright) for the main user journeys. Each script prints PASS/FAIL per check.

```bash
npm run build && npm start            # serves http://localhost:3000
node tests/e2e/auth.e2e.js            # sign up, log in, reset password, profile, route protection
node tests/e2e/checkout.e2e.js        # membership checkout, test payments, upgrade/downgrade/cancel
node tests/e2e/booking.e2e.js         # schedule, eligibility, drop-in, overlap, cancel, filters
node tests/e2e/shop.e2e.js            # catalogue, variants, stock, cart, pickup checkout, orders
node tests/e2e/content.e2e.js         # contact form, FAQ, policy pages
node tests/e2e/links.e2e.js           # crawls every internal link and reports broken ones
BASE=https://shrupan15.github.io/Gym node tests/e2e/shop.e2e.js   # against the live site
```

Each script uses a fresh browser, so its demo data starts empty.
