const { chromium } = require('playwright');
const B = process.env.BASE || 'http://localhost:3000';
let pass = 0, fail = 0;
const vis = (l, t = 6000) => l.first().waitFor({ timeout: t }).then(() => true).catch(() => false);
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
const cartCount = (p) => p.getByRole('link', { name: /^Cart, / }).getAttribute('aria-label');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));

  // 1. Catalogue, search, filters, sort
  await p.goto(B + '/shop'); await p.locator('article').first().waitFor();
  ok((await p.locator('article').count()) === 10, 'shop lists 10 products');
  await p.getByPlaceholder(/Search shakes/).fill('towel'); ok((await p.locator('article').count()) === 1, 'search finds the towel');
  await p.getByPlaceholder(/Search shakes/).fill('zzz'); ok(await vis(p.getByText('No products match')), 'empty search state');
  await p.getByRole('button', { name: 'Clear search and filters' }).click();
  await p.getByRole('button', { name: 'Apparel', exact: true }).click(); ok((await p.locator('article').count()) === 1, 'category filter');
  await p.getByRole('button', { name: 'All products' }).click();
  await p.getByLabel('Sort by').selectOption('price-desc'); ok((await p.locator('article h3').first().innerText()).includes('Duffel'), 'sort by price high-low');
  await p.getByLabel('In stock only').check(); ok(!(await p.locator('article', { hasText: 'Duffel' }).count()), 'in-stock filter hides out-of-stock duffel');

  // 2. Product pages: out of stock, sizes, quantity limits
  await p.goto(B + '/shop/gym-duffel-bag'); ok(await vis(p.getByText('Out of stock')) && !(await p.getByRole('button', { name: 'Add to Cart', exact: true }).count()), 'out-of-stock product cannot be added');
  await p.goto(B + '/shop/training-tee');
  ok(await p.getByLabel(/XXL/).isDisabled(), 'sold-out size is disabled');
  await p.getByText('M', { exact: true }).click(); await p.getByRole('button', { name: 'Increase quantity' }).click(); await p.getByRole('button', { name: 'Increase quantity' }).click();
  await p.getByRole('button', { name: 'Add to Cart', exact: true }).click();
  ok(await vis(p.getByText('Iron Harbor Training T-Shirt (M) added to cart')), 'add size M ×3 shows confirmation');
  ok((await cartCount(p)) === 'Cart, 3 items', 'nav cart count updates');
  await p.goto(B + '/shop/strawberry-protein-shake');
  for (let i = 0; i < 8; i++) { const inc = p.getByRole('button', { name: 'Increase quantity' }); if (await inc.isEnabled()) await inc.click(); }
  ok((await p.getByLabel('Quantity', { exact: true }).inputValue()) === '6', 'quantity capped at stock (6)');
  await p.getByRole('button', { name: 'Add to Cart', exact: true }).click();
  ok(await vis(p.getByText('You have all available stock')), 'cannot exceed inventory');

  // 3. Cart, then checkout requires login and keeps the cart
  await p.goto(B + '/cart'); ok(await vis(p.getByText('Sales tax')), 'cart shows totals with tax');
  await p.getByRole('button', { name: 'Remove Strawberry Protein Shake from cart' }).click();
  ok(!(await p.getByText('Strawberry Protein Shake').count()), 'remove item');
  await p.goto(B + '/shop/strawberry-protein-shake'); await p.getByRole('button', { name: 'Add to Cart', exact: true }).click();
  await p.goto(B + '/cart'); await p.getByRole('link', { name: 'Proceed to Checkout' }).click();
  await p.waitForURL(/\/login\?next=%2Fcheckout/); ok(await vis(p.getByText('Your cart is saved')), 'checkout asks to log in, cart preserved');
  await p.getByRole('button', { name: 'Use the demo account' }).click(); await p.getByRole('button', { name: 'Log In' }).click();
  await p.waitForURL(/\/checkout$/); ok(await vis(p.getByText('3 × Iron Harbor Training T-Shirt')), 'after login the cart is intact at checkout');

  // 4. Checkout validation + declined payment
  await p.fill('#co-phone', ''); await p.getByRole('button', { name: /Complete Purchase/ }).click();
  ok(await vis(p.getByText('Enter a phone number')), 'phone required for pickup');
  await p.fill('#co-phone', '+1 555 010 2030');
  await p.getByRole('button', { name: /Card declined/ }).click(); await p.getByRole('button', { name: /Complete Purchase/ }).click();
  ok(await vis(p.getByText("Your card was declined. Try a different card. Your order hasn't been placed.")), 'declined payment: no order');
  ok(await p.evaluate(() => !JSON.parse(localStorage.getItem('ihf.orders.v1') || '[]').length), 'no order stored after failure');

  // 5. Success
  await p.getByRole('button', { name: /Successful payment/ }).click(); await p.getByRole('button', { name: /Complete Purchase/ }).dblclick();
  await p.waitForURL(/\/orders\/confirmation\?order=/, { timeout: 10000 });
  ok(await vis(p.getByText(/IHF-ORD-/)), 'order confirmation with order number');
  ok(await vis(p.getByText('Show your order number')), 'pickup instructions shown');
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem('ihf.orders.v1')).length === 1), 'exactly one order created (double click safe)');
  ok((await cartCount(p)) === 'Cart, 0 items', 'cart cleared after purchase');
  await p.goto(B + '/shop/strawberry-protein-shake'); ok(await vis(p.getByText('Only 5 left')), 'inventory decreased after purchase');

  // 6. Member discount (Plus), shakes excluded
  await p.evaluate(() => {
    const uid = JSON.parse(localStorage.getItem('ihf.session.v1') || sessionStorage.getItem('ihf.session.v1')).userId;
    const now = new Date(), next = new Date(now); next.setMonth(next.getMonth() + 1);
    const all = JSON.parse(localStorage.getItem('ihf.billing.v1') || '{}');
    all[uid] = { payments: [], membership: { id: 'm', memberId: 'IHF-2026-T', planId: 'plus', status: 'active', startDate: now.toISOString(), periodStart: now.toISOString(), nextBillingDate: next.toISOString(), memberSince: now.toISOString() } };
    localStorage.setItem('ihf.billing.v1', JSON.stringify(all));
  });
  await p.goto(B + '/shop/gym-towel'); await p.getByRole('button', { name: 'Add to Cart', exact: true }).click();
  await p.goto(B + '/shop/vanilla-protein-shake'); await p.getByRole('button', { name: 'Add to Cart', exact: true }).click();
  await p.goto(B + '/cart');
  ok(await vis(p.getByText('Plus member discount (10%)')) && await vis(p.getByText('−$1.20')), 'Plus 10% discount on eligible items only ($1.20 on the towel)');

  // 7. Stock changes while in cart
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('ihf.sold.v1') || '{}'); s['gym-towel:default'] = 30; localStorage.setItem('ihf.sold.v1', JSON.stringify(s)); });
  await p.reload(); ok(await vis(p.getByText('Now out of stock')), 'cart flags item that sold out');
  ok((await p.getByRole('link', { name: 'Proceed to Checkout' }).getAttribute('aria-disabled')) === 'true', 'checkout blocked until fixed');

  // 8. Orders: status progression and cancellation
  await p.goto(B + '/dashboard'); ok(await vis(p.getByText(/IHF-ORD-/)), 'dashboard shows recent order');
  await p.goto(B + '/dashboard/orders'); await p.getByRole('link', { name: /View Order Details/ }).first().click();
  ok(await vis(p.getByText('Order confirmed').first()), 'order starts as confirmed');
  await p.getByRole('button', { name: 'Demo: next status' }).click(); ok(await vis(p.getByText('Preparing').first()), 'status → Preparing');
  await p.getByRole('button', { name: 'Cancel Order' }).click(); await p.getByRole('button', { name: 'Yes, Cancel Order' }).click();
  ok(await vis(p.getByText('Your order has been cancelled')), 'order cancelled');
  await p.goto(B + '/shop/strawberry-protein-shake'); ok(await vis(p.getByText('In stock', { exact: true })) && !(await p.getByText(/Only \d left/).count()), 'cancellation returns stock (6 → In stock)');

  ok(errs.length === 0, 'no page errors ' + errs.join(' | ').slice(0, 200));
  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close();
})().catch(e => { console.error('CRASH', e.message.split('\n').slice(0, 3).join(' ')); process.exit(1); });
