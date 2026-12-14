const { chromium } = require('playwright');
const B = process.env.BASE || 'http://localhost:3000';
let pass = 0, fail = 0;
const vis = (l, t = 6000) => l.first().waitFor({ timeout: t }).then(() => true).catch(() => false);
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));

  // Contact form
  await p.goto(B + '/contact');
  await p.getByRole('button', { name: 'Send Message' }).click();
  ok(await vis(p.getByText('Enter your full name.')) && await vis(p.getByText('Choose what your message is about.')), 'contact form validates required fields');
  ok(await p.evaluate(() => document.activeElement?.id) === 'contact-name', 'focus moves to first error');
  await p.fill('#contact-name', 'Sam Taylor'); await p.fill('#contact-email', 'sam@example'); await p.fill('#contact-phone', 'abc');
  await p.selectOption('#contact-subject', 'Classes and booking'); await p.fill('#contact-message', 'Hi');
  await p.getByRole('button', { name: 'Send Message' }).click();
  ok(await vis(p.getByText('Enter a valid email address')) && await vis(p.getByText('Enter a valid phone number.')) && await vis(p.getByText('at least 10 characters')), 'invalid email, phone and short message rejected');
  await p.fill('#contact-email', 'sam@example.com'); await p.fill('#contact-phone', '');
  await p.fill('#contact-message', 'Do you have beginner classes on Saturday mornings?');
  await p.getByRole('button', { name: 'Send Message' }).click();
  ok(await vis(p.getByText('Message ready, not sent.')) && await vis(p.getByText("hasn't been delivered")), 'submission is honest: not claimed as delivered');
  ok(await vis(p.getByText('Do you have beginner classes on Saturday mornings?')), 'message summary shown for copying');
  ok(await vis(p.getByText('Map placeholder')), 'map placeholder shown');

  // FAQ
  await p.goto(B + '/faq');
  const total = await p.locator('details').count(); ok(total >= 20, `FAQ lists ${total} questions in groups`);
  await p.getByPlaceholder('Search questions').fill('forgot'); ok((await p.locator('details').count()) === 1, 'FAQ search narrows results');
  await p.getByPlaceholder('Search questions').fill('zzzz'); ok(await vis(p.getByText('No questions match')), 'FAQ empty search state');
  await p.getByRole('button', { name: 'Clear search' }).click();
  await p.getByRole('button', { name: 'Classes and booking' }).click(); ok((await p.locator('details').count()) === 5, 'topic filter');
  await p.getByText('How far ahead can I book?').click(); ok(await vis(p.getByText('up to 14 days ahead')), 'answer expands and reflects configured booking rules');
  ok((await p.locator('script[type="application/ld+json"]').allTextContents()).some(t => t.includes('"FAQPage"')), 'FAQPage structured data present');

  // Policy pages
  for (const [path, h] of [['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/membership-policy', 'Membership'], ['/cancellation-policy', 'Cancellation']]) {
    await p.goto(B + path);
    const okPage = await vis(p.getByRole('heading', { level: 1, name: new RegExp(h, 'i') })) && await vis(p.getByText('Draft for review.')) && (await p.locator('nav[aria-label="On this page"] a').count()) >= 5;
    ok(okPage, `${path}: heading, draft notice and contents`);
  }
  await p.goto(B + '/membership-policy'); ok(await vis(p.getByText('Plus: $49 per month.')), 'membership policy shows configured prices');
  await p.goto(B + '/cancellation-policy'); ok(await vis(p.getByText('We hold orders for 7 days')), 'pickup policy uses configured hold period');

  ok(errs.length === 0, 'no page errors ' + errs.join(' | ').slice(0, 200));
  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close();
})().catch(e => { console.error('CRASH', e.message.split('\n').slice(0, 3).join(' ')); process.exit(1); });
