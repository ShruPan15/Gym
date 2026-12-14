# Assumptions and simulated features

The site has no backend yet. Everything below runs inside the visitor's browser so the full journeys can be designed, reviewed and tested. **None of it is production-ready as a real service.** Each simulated area lives in `src/lib/` behind a small set of functions, so a real backend can replace it without redesigning the pages.

## What is simulated

| Area | How it works now | What production needs |
|---|---|---|
| **Accounts** (sign up, log in, log out, profile, change password) | Stored in the browser's `localStorage`. Passwords are never stored: only a salted PBKDF2-SHA256 hash (120,000 iterations). "Remember me" keeps you signed in for 30 days; otherwise for 12 hours or until the browser closes. | A real auth provider (for example Supabase Auth, Auth0 or Clerk) with server-side sessions, email verification and rate limiting. Browser-side hashing does not protect accounts from someone with access to the device. |
| **Password reset** | The reset link is shown on screen instead of emailed. It expires after 30 minutes and works once. | Email delivery of the reset link. |
| **Membership checkout and billing** | Test mode only. Only four test card numbers are accepted (see README). The simulated charge gives each attempt an idempotency key so a double-click can't charge twice. Upgrades apply at once; downgrades and cancellations take effect at the next billing date. | A payment provider (for example Stripe Checkout or Billing) with webhooks. Card details must never touch the site's own code. |
| **Class booking** | The weekly timetable is generated from `src/config/schedule.ts`. Spots already taken by other members are filled with fixed demo numbers that stay the same on every visit. Your own bookings, cancellations and drop-in payments are saved in your browser. | A booking database shared by all members, with capacity enforced on the server. |
| **Shop orders and stock** | Your cart, orders and the stock you've bought are saved in your browser. Order status moves forward only when you press the "Demo: next status" button on an order. Pick-up only; no shipping. | An order database, stock control and staff tools to update order status. |
| **Contact form** | Checks the message, then says clearly that it was **not sent** and gives the gym's email and phone instead. | An email or form service (for example Resend, Postmark or Formspree). |
| **Member data across devices** | None: each browser has its own accounts and data, and clearing site data resets everything. | Comes with the backend above. |

## Business assumptions (please confirm)

These were needed to build working pages. Each is a placeholder that is easy to change in `src/config/`.

- **Time zone:** America/New_York. Class times and "today" follow this zone.
- **Membership prices:** Basic $29, Plus $49, Elite $79 per month. No joining fee and no contract.
- **What each plan includes:**
  - Basic: gym floor only.
  - Plus: standard classes, 10% shop discount.
  - Elite: all classes including premium, 15% shop discount, 1 personal-training session a month, 14-day booking window.
- **Premium classes:** Mat Pilates and Boxing Conditioning.
- **Drop-in prices** for classes a plan doesn't include: $15 standard, $20 premium.
- **Booking window:** 7 days ahead; 14 days for Elite. Visitors can browse 3 weeks of timetable.
- **Sales tax:** 6.25% on shop orders, applied after member discounts. Protein shakes get no member discount.
- **Pick-up:** orders are ready 2 hours after ordering and held for 7 days. Maximum 10 of any item per order.
- **Timetable, class list, products and stock levels** are demo content.

## Content that is placeholder, not fact

In line with the brief, no business facts were invented.

- **Contact details and opening hours:** shown as `[bracketed placeholders]`.
- **Trainers:** the four trainers are clearly marked sample profiles. Experience and qualifications are left empty.
- **Testimonials:** labelled as sample content.
- **Founding date and business history:** nothing is stated.
- **Policy pages** (privacy, terms, membership, cancellation): reasonable starting drafts, marked as needing legal review before launch.

## Images and video

All photography, the hero video and the logo were generated with Higgsfield AI for this project. They show no real members, staff or premises. Replace them with real photos of the gym before launch if you'd rather show the actual space and team.
