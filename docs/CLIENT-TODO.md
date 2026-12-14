# What we still need from Iron Harbor Fitness

Items marked **Required** block a real launch. Most are one-line changes in `src/config/` once we have the answer.

## Business details: Required

- [ ] Confirm the business name and legal entity name (for the footer, terms and privacy policy).
- [ ] Street address, city, state, ZIP. Also a map link, or the exact pin for an embedded map.
- [ ] Public phone number and email address.
- [ ] Opening hours, including holiday hours.
- [ ] Time zone (currently assumed America/New_York).
- [ ] Social media links (Instagram, Facebook, YouTube, TikTok); they currently go nowhere. Remove any you don't use.
- [ ] Domain name for the live site.

## Memberships and pricing: Required

- [ ] Confirm the plan names, monthly prices and what each plan includes. Current assumptions are in [ASSUMPTIONS.md](ASSUMPTIONS.md).
- [ ] Any joining fee, contract length or annual option.
- [ ] Which classes count as premium.
- [ ] Drop-in class prices.
- [ ] Booking rules: how far ahead members can book, and the late-cancellation and no-show policy.

## Shop: Required if the shop launches

- [ ] Product list, photos, prices, sizes and colors.
- [ ] Sales tax rate (currently a 6.25% placeholder).
- [ ] Pick-up process: how long until an order is ready and how long it is held.
- [ ] Returns policy.

## People and content

- [ ] **Trainers:** real names, photos, bios, years of experience and certifications, each with permission to publish. The current four are samples.
- [ ] **Testimonials:** real member quotes, each with written permission. The current ones are labelled samples and should be removed if none are available.
- [ ] **Your story:** founding year, history and mission for the About page. Nothing has been invented.
- [ ] **Real class timetable** and class descriptions.
- [ ] **Photography:** optional real photos of the gym, team and members (with releases) to replace the AI-generated images.
- [ ] **Logo:** approve the generated logo, or supply the official files (SVG preferred).

## Legal: Required

- [ ] Have a lawyer review the Privacy Policy, Terms of Use, Membership Policy and Cancellation Policy drafts.
- [ ] Liability waiver or health questionnaire, if members must accept one when joining.
- [ ] Cookie or analytics consent requirements, if analytics will be added.

## Accounts and services for the real backend

- [ ] Payment provider account (for example Stripe), in your business's name.
- [ ] Authentication and database provider (for example Supabase).
- [ ] Email sending service for contact messages, password resets and receipts.
- [ ] Hosting account for the production site.
- [ ] Who on staff manages bookings, orders and member questions, and where those notifications should go.
