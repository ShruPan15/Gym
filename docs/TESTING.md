# Testing checklist and results

**Last full run:** 14 December 2026, on a local production build (`npm run build && npm start`), Chromium via Playwright. After deployment, the suites are run again against the live GitHub Pages site.

How to run the browser tests: [tests/e2e/README.md](../tests/e2e/README.md). Each script prints PASS or FAIL per check.

## Results summary

| Area | How it was tested | Result |
|---|---|---|
| Accounts | `auth.e2e.js` | 26/26 pass |
| Membership checkout and billing | `checkout.e2e.js` | 34/34 pass |
| Class booking | `booking.e2e.js` | 22/22 pass |
| Shop, cart and orders | `shop.e2e.js` | 33/33 pass |
| Contact, FAQ, policy pages | `content.e2e.js` | 19/19 pass |
| Broken links | `links.e2e.js` crawls every internal link | 43 pages, 0 broken links |
| Accessibility (automated) | `a11y.e2e.js`: axe-core with WCAG 2.0, 2.1 and 2.2 A/AA rules on 21 public views, 7 member views and the booking dialog | 0 violations |
| Keyboard and reduced motion | `keyboard.e2e.js` | 12/12 pass |
| Mobile layout | Every page at 390px and 320px wide checked for sideways scrolling | 80 page loads, 0 overflow |
| Lighthouse | 5 key pages, mobile profile | Accessibility, Best Practices and SEO: 100 on all five pages. Performance: see below |
| TypeScript | `npm run typecheck` | No errors |

## Functional checklist

### Accounts
- [x] Sign up: validation messages, password strength rules, duplicate email rejected
- [x] Log in with the demo account; wrong password shows a general error that doesn't reveal whether the email exists
- [x] "Remember me" keeps you signed in; without it the session ends with the browser
- [x] Log out, including in other open tabs
- [x] Forgot and reset password: single-use link that expires after 30 minutes
- [x] Profile edit and password change
- [x] Member pages send signed-out visitors to log in, then return them to the page they wanted
- [x] Passwords are stored only as salted hashes, never as plain text

### Membership
- [x] Plan cards, comparison table and FAQs
- [x] Checkout with each test card: success, declined, insufficient funds, processing error
- [x] Double-clicking Pay charges only once
- [x] Confirmation page and digital membership card
- [x] Upgrade takes effect at once; downgrade and cancellation are scheduled for the next billing date; a cancellation can be undone

### Class booking
- [x] Schedule by day and week, filters by class type, trainer and level
- [x] Signed-out visitor → log in → the booking dialog reopens
- [x] Non-member is offered a paid drop-in; a declined card does not book
- [x] Classes included in a plan book without payment; premium classes charge the drop-in price
- [x] Overlapping bookings are blocked; full classes can't be booked
- [x] The 7-day booking window (14 days for Elite) is enforced
- [x] Classes that have started show "Booking closed"
- [x] Cancelling frees the spot and appears in the dashboard

### Shop
- [x] Catalogue filters and sorting; product pages with size and color options
- [x] Out-of-stock options are disabled; low stock shows "Only N left"
- [x] Cart quantity limits, removal, persistence after reload
- [x] Member discounts apply, but not to excluded items; tax is applied after discounts
- [x] Pick-up checkout with test payments; stock goes down after purchase
- [x] Order history, order details, cancelling an order returns its stock

### Content
- [x] Contact form validation; on submit it says plainly the message was **not sent**
- [x] FAQ search and categories; FAQ structured data
- [x] Privacy, terms, membership and cancellation policies are linked from the footer and marked as drafts

## Accessibility (WCAG 2.2 AA)

Automated checks cover a large share of the rules but not all of them. Manual checks done:

- [x] Skip link is the first Tab stop and jumps to the main content
- [x] Every interactive element shows a visible focus outline
- [x] Dialogs move focus inside, close with Escape and return focus to the button that opened them
- [x] Mobile menu closes with Escape and returns focus to the menu button
- [x] Text contrast meets AA. Orange text was darkened where needed, and the muted gray text was strengthened
- [x] Button names start with their visible label, for voice-control users (for example "Book Now: Saturday HIIT")
- [x] Form errors are linked to their fields and announced
- [x] With reduced motion turned on, the hero video, marquee and entrance animations are switched off
- [x] Pages zoom to 320px width without sideways scrolling
- [ ] Not yet done: a full pass with a screen reader (VoiceOver, NVDA). Recommended before launch

## Search engines

- [x] Each public page has one H1, a unique title and a meta description
- [x] Open Graph and Twitter share image (1200×630)
- [x] Structured data: HealthClub on every page (confirmed facts only), FAQPage on the FAQ page
- [x] `sitemap.xml` lists the 35 public pages; `robots.txt` disallows account, cart and checkout pages
- [x] Account, cart, checkout and confirmation pages are marked `noindex`

## Performance

Lighthouse mobile profile on a local production build:

| Page | Performance | LCP (simulated) | LCP (measured) | Layout shift |
|---|---|---|---|---|
| Home | 83 | 3.7 s | 0.3 s | 0 |
| Shop | 84 | 4.2 s | 0.2 s | 0 |
| Schedule | 77 | 3.5 s | 0.4 s | 0 |
| Classes | 84 | 4.2 s | 0.2 s | 0 |
| Membership | 87 | 3.7 s | 0.2 s | 0 |

"Simulated" is Lighthouse's estimate for a mid-range phone on a slow 4G connection. "Measured" is what the browser recorded on the test machine.

Changes made during QA:
- Responsive 480px image versions
- High fetch priority for the main image
- Fewer font files
- The hero headline no longer animates in, because the animation delayed when the page counted as painted
- A placeholder sized to the final layout on the schedule (layout shift went from 1.0 to 0)

The remaining gap comes mostly from the size of the JavaScript. Moving to a real server-rendered backend will reduce it.

## Browsers and devices

Tested in Chromium at 1440, 1024, 768, 390 and 320px widths. Still to do before launch: a check on real devices with Safari (iOS and macOS) and Firefox.

## Known limitations

- All data is per browser (see [ASSUMPTIONS.md](ASSUMPTIONS.md)). Two people can't see each other's bookings, and stock isn't shared.
- The booking test skips the "Booking closed" check if it runs before the first class of the day has started (for example just after midnight on a Monday).
