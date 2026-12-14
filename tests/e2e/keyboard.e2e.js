// Keyboard and reduced-motion checks that automated audits can't cover.
const { chromium } = require('playwright');
const B = process.env.BASE || 'http://localhost:3000';
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  await p.goto(B + '/');
  await p.keyboard.press('Tab');
  ok(await p.evaluate(() => document.activeElement?.textContent?.trim() === 'Skip to content'), 'first Tab reaches "Skip to content"');
  const skipVisible = await p.evaluate(() => { const r = document.activeElement.getBoundingClientRect(); return r.width > 20 && r.height > 10; });
  ok(skipVisible, 'skip link becomes visible on focus');
  await p.keyboard.press('Enter'); ok(await p.evaluate(() => location.hash === '#main'), 'skip link jumps to main content');
  await p.goto(B + '/'); for (let i = 0; i < 4; i++) await p.keyboard.press('Tab');
  const outline = await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  ok(outline !== 'none', 'focused nav link shows a visible focus indicator (' + outline + ')');

  // Dialog focus management
  await p.goto(B + '/schedule'); await p.getByRole('tab').nth(6).click();
  const trigger = p.locator('article').getByRole('button').first(); await trigger.focus(); await p.keyboard.press('Enter');
  ok(await p.evaluate(() => !!document.activeElement?.closest('dialog')), 'opening the booking dialog moves focus into it');
  await p.keyboard.press('Escape');
  ok(await p.evaluate(() => !document.querySelector('dialog[open]')), 'Escape closes the dialog');
  ok(await trigger.evaluate((el) => el === document.activeElement), 'focus returns to the button that opened it');

  // Mobile menu
  const m = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await m.goto(B + '/'); await m.getByRole('button', { name: 'Open menu' }).click();
  ok(await m.locator('#mobile-menu').isVisible(), 'mobile menu opens');
  await m.keyboard.press('Escape');
  ok(!(await m.locator('#mobile-menu').isVisible()) && await m.evaluate(() => document.activeElement?.id === 'menu-toggle'), 'Escape closes the mobile menu and restores focus');

  // FAQ accordion works with the keyboard
  await p.goto(B + '/faq'); const sum = p.locator('summary').first(); await sum.focus(); await p.keyboard.press('Enter');
  ok(await p.locator('details').first().evaluate((d) => d.open), 'FAQ answers open with the keyboard');

  // Reduced motion
  const r = await (await b.newContext({ reducedMotion: 'reduce' })).newPage();
  await r.goto(B + '/'); await r.waitForTimeout(500);
  ok(await r.locator('video').evaluate((v) => getComputedStyle(v).display === 'none'), 'prefers-reduced-motion hides the hero video (still image shown)');
  const marquee = await r.locator('.animate-marquee').evaluate((e) => parseFloat(getComputedStyle(e).animationDuration));
  ok(marquee < 0.1, 'prefers-reduced-motion stops the marquee animation');

  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close();
})().catch(e => { console.error('CRASH', e.message.split('\n')[0]); process.exit(1); });
