// Automated accessibility audit (axe-core, WCAG 2.0/2.1/2.2 A + AA rules) across public and member pages, plus open dialogs.
const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const B = process.env.BASE || 'http://localhost:3000';
const publicPages = ['/', '/about', '/trainers', '/trainers/maya-okafor', '/classes', '/classes/pilates', '/membership', '/schedule', '/shop', '/shop/training-tee', '/cart', '/contact', '/faq', '/privacy', '/terms', '/membership-policy', '/cancellation-policy', '/login', '/signup', '/forgot-password', '/does-not-exist'];
const memberPages = ['/dashboard', '/dashboard/membership', '/dashboard/bookings', '/dashboard/orders', '/dashboard/profile', '/membership/checkout?plan=plus', '/checkout'];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  let total = 0;
  const audit = async (label) => {
    const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    for (const v of r.violations) {
      total += v.nodes.length;
      console.log(`✗ ${label} — ${v.id} (${v.impact}) ×${v.nodes.length}: ${v.help}`);
      for (const n of v.nodes.slice(0, 3)) console.log(`    ${n.target.join(' ')}  ${n.failureSummary.split('\n')[1]?.trim() ?? ''}`);
    }
    if (!r.violations.length) console.log(`✓ ${label}`);
  };
  for (const path of publicPages) { await p.goto(B + path, { waitUntil: 'load' }); await p.waitForTimeout(600); await audit(path); }
  await p.goto(B + '/login'); await p.getByRole('button', { name: 'Use the demo account' }).click(); await p.getByRole('button', { name: 'Log In' }).click(); await p.waitForURL(/dashboard/);
  await p.goto(B + '/shop/gym-towel'); await p.getByRole('button', { name: 'Add to Cart', exact: true }).click();
  for (const path of memberPages) { await p.goto(B + path, { waitUntil: 'load' }); await p.waitForTimeout(700); await audit(path); }
  await p.goto(B + '/schedule'); await p.getByRole('tab').nth(6).click(); await p.locator('article').getByRole('button').first().click(); await p.waitForTimeout(400); await audit('booking dialog');
  console.log(`\n${total} violation node(s)`);
  await b.close(); process.exit(total ? 1 : 0);
})();
