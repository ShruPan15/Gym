const { chromium } = require('playwright');
const B = process.env.BASE || 'http://localhost:3000';
let pass = 0, fail = 0;
const vis = (l, t = 6000) => l.first().waitFor({ timeout: t }).then(() => true).catch(() => false);
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
const billing = (p) => p.evaluate(() => Object.values(JSON.parse(localStorage.getItem('ihf.billing.v1') || '{}'))[0] || { membership: null, payments: [] });
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));

  // 1. Logged-out plan selection → login → back to checkout
  await p.goto(B + '/membership'); await p.getByRole('link', { name: /Choose Plus membership/ }).first().click();
  await p.waitForURL(/\/login\?next=/); ok(await vis(p.getByText('checkout for the Plus membership')), 'logged-out Choose Plus asks to log in, keeps plan');
  await p.getByRole('button', { name: 'Use the demo account' }).click(); await p.getByRole('button', { name: 'Log In' }).click();
  await p.waitForURL(/\/membership\/checkout\?plan=plus/); ok(true, 'after login, lands on Plus checkout');

  // 2. Review step
  await vis(p.getByRole('button', { name: 'Continue to Payment' }));
  await p.getByRole('button', { name: 'Continue to Payment' }).click();
  ok(await vis(p.getByText('Please confirm you agree')), 'terms required before payment');
  await p.locator('label', { hasText: 'Elite' }).first().click();
  ok(await vis(p.locator('aside').getByText('$79', { exact: true }).first()), 'changing plan to Elite updates summary');
  await p.locator('label', { hasText: 'Plus' }).first().click();
  await p.check('#checkout-terms'); await p.getByRole('button', { name: 'Continue to Payment' }).click();
  ok(await vis(p.getByRole('button', { name: 'Pay $49 (test)' })), 'payment step shows test amount $49');

  // 3. Card validation
  await p.fill('#card-number', '4111 1111 1111 1111'); await p.fill('#card-expiry', '0120'); await p.fill('#card-cvc', '1');
  await p.getByRole('button', { name: /Pay \$49/ }).click();
  ok(await vis(p.getByText("real cards aren't accepted")), 'non-test card rejected');
  ok(await vis(p.getByText('This card has expired.')), 'expired date rejected');
  ok(await vis(p.getByText('Enter the 3-digit security code.')), 'bad CVC rejected');

  // 4. Declined, then processing error
  await p.getByRole('button', { name: /Card declined/ }).click(); await p.getByRole('button', { name: /Pay \$49/ }).click();
  ok(await vis(p.getByText('Your card was declined.')), 'declined card shows error');
  ok((await billing(p)).membership === null, 'declined payment does not activate membership');
  await p.getByRole('button', { name: /Processing error/ }).click(); await p.getByRole('button', { name: /Pay \$49/ }).click();
  ok(await vis(p.getByText('temporary error')), 'processing error shows retry message');

  // 5. Success with a double click
  await p.getByRole('button', { name: /Successful payment/ }).click();
  const pay = p.getByRole('button', { name: /Pay \$49/ });
  await pay.dblclick();
  await p.waitForURL(/\/membership\/confirmation\?payment=pi_test_/, { timeout: 10000 });
  ok(await vis(p.getByText('Test payment successful')), 'confirmation page shown');
  const bl = await billing(p);
  ok(bl.membership?.planId === 'plus' && /^IHF-\d{4}-/.test(bl.membership.memberId), 'Plus membership active with member ID ' + bl.membership?.memberId);
  ok(bl.payments.filter(x => x.status === 'succeeded').length === 1 && bl.payments.length === 3, 'one success + two failed attempts recorded (no duplicate)');
  ok(await vis(p.getByText(bl.membership.memberId).first()), 'confirmation shows membership ID');

  // 6. Dashboard + membership page + nav
  await p.goto(B + '/dashboard'); ok(await vis(p.getByRole('img', { name: /Plus membership card/ })), 'dashboard shows digital membership card');
  ok(await vis(p.getByRole('link', { name: 'Book a Class' }).first()), 'navbar CTA becomes Book a Class for members');
  await p.goto(B + '/membership'); ok(await vis(p.getByRole('link', { name: 'Your Current Plan' })), 'plan cards mark the current plan');
  await p.goto(B + '/dashboard/membership'); ok(await vis(p.getByText('Test payment history')) && await vis(p.getByText('Declined').first()), 'payment history lists attempts');

  // 7. Same plan / downgrade
  await p.goto(B + '/membership/checkout?plan=plus'); ok(await vis(p.getByText("You're already a")), 'checkout for current plan prevents duplicate');
  await p.goto(B + '/membership/checkout?plan=basic'); await p.getByRole('button', { name: 'Confirm Change to Basic' }).click();
  await p.waitForURL(/changed=1/); ok(await vis(p.getByText('Your plan changes to')), 'downgrade scheduled for next billing date');
  await p.getByRole('button', { name: 'Keep Plus' }).click(); ok(await vis(p.getByText("You'll stay on Plus.")), 'scheduled downgrade can be undone');

  // 8. Upgrade (prorated)
  await p.goto(B + '/membership/checkout?plan=elite'); await p.check('#checkout-terms');
  ok(await vis(p.locator('aside').getByText('Price difference')), 'upgrade shows prorated price difference');
  await p.getByRole('button', { name: 'Continue to Payment' }).click(); await p.getByRole('button', { name: /Successful payment/ }).click();
  await p.getByRole('button', { name: /Pay \$30 \(test\)/ }).click();
  await p.waitForURL(/confirmation/, { timeout: 10000 }); ok(await vis(p.getByText("You're now")), 'upgrade to Elite confirmed ($30 difference)');
  ok((await billing(p)).membership.planId === 'elite', 'membership is now Elite');

  // 9. Cancel via modal (Escape first), then resume
  await p.goto(B + '/dashboard/membership'); await p.getByRole('button', { name: 'Cancel Membership' }).click();
  ok(await vis(p.getByRole('dialog', { name: 'Cancel membership?' })), 'cancel opens confirmation dialog');
  await p.keyboard.press('Escape'); ok(!(await p.getByRole('dialog').isVisible()), 'Escape closes dialog');
  await p.getByRole('button', { name: 'Cancel Membership' }).click(); await p.getByRole('button', { name: 'Yes, Cancel' }).click();
  ok(await vis(p.getByText('Your membership is cancelled and ends on')), 'cancellation keeps access until period end');
  await p.getByRole('button', { name: 'Keep My Membership' }).click();
  ok((await billing(p)).membership.status === 'active', 'membership resumed');

  // 10. Edge cases
  await p.goto(B + '/membership/confirmation?payment=bogus'); ok(await vis(p.getByText('Confirmation not found.')), 'unknown confirmation handled');
  const store = await p.evaluate(() => JSON.stringify({ ...localStorage }));
  ok(!store.includes('4242424242424242') && !store.includes('"cvc"'), 'card number and CVC never stored');
  const p2 = await (await b.newContext()).newPage(); await p2.goto(B + '/membership/checkout?plan=elite');
  await p2.waitForURL(/\/login\?next=%2Fmembership%2Fcheckout%3Fplan%3Delite/); ok(true, 'checkout is protected and preserves plan');
  await p2.goto(B + '/login'); await p2.getByRole('button', { name: 'Use the demo account' }).click(); await p2.getByRole('button', { name: 'Log In' }).click(); await p2.waitForURL(/dashboard/);
  await p2.goto(B + '/membership/checkout?plan=gold'); ok(await vis(p2.getByText("couldn't find that plan")), 'unknown plan falls back to Plus with notice');

  ok(errs.length === 0, 'no page errors ' + errs.join(' | ').slice(0, 200));
  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close();
})().catch(e => { console.error('CRASH', e.message.split('\n')[0]); process.exit(1); });
