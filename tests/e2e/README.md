# End-to-end checks

Browser tests (Playwright) for the main user journeys. Each script prints PASS/FAIL per check.

```bash
npm run build && npm start            # serves http://localhost:3000
node tests/e2e/auth.e2e.js            # sign up, log in, reset password, profile, protection
node tests/e2e/checkout.e2e.js        # membership checkout, test payments, upgrade/downgrade/cancel
node tests/e2e/booking.e2e.js         # schedule, eligibility, drop-in, overlap, cancel, filters
BASE=https://shrupan15.github.io/Gym node tests/e2e/booking.e2e.js   # against the live site
```

Each script uses a fresh browser, so its demo data starts empty.
