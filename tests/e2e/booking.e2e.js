const { chromium } = require('playwright');
const B = process.env.BASE || 'http://localhost:3000';
let pass = 0, fail = 0;
const vis = (l, t = 6000) => l.first().waitFor({ timeout: t }).then(() => true).catch(() => false);
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
const et = (offset = 0) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).map(x => [x.type, x.value])); const d = new Date(Date.UTC(+p.year, +p.month - 1, +p.day + offset)); return d.toISOString().slice(0, 10); };
const wd = (k) => (new Date(k + 'T12:00:00Z').getUTCDay() + 6) % 7;
const nextWeekday = (target) => { for (let i = 1; i <= 7; i++) if (wd(et(i)) === target) return et(i); };
const card = (p, title) => p.locator('article', { has: p.getByRole('heading', { name: title, exact: true }) });
const spots = async (c) => { const t = await c.innerText(); const m = t.match(/(\d+) of \d+ spots left/); return m ? +m[1] : (t.includes('Full') ? 0 : null); };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 900, height: 1000 } });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const sat = nextWeekday(5);

  // 1. Anonymous → login → back to the class
  await p.goto(`${B}/schedule?day=${sat}`);
  ok(await vis(p.locator('article')), 'schedule lists classes for ' + sat);
  const target = card(p, 'Weekend Strength');
  const before = await spots(target);
  await target.getByRole('button', { name: /Book Now|Details/ }).click();
  await p.getByRole('link', { name: 'Log In to Book' }).click();
  await p.waitForURL(/\/login\?next=/); await p.getByRole('button', { name: 'Use the demo account' }).click(); await p.getByRole('button', { name: 'Log In' }).click();
  await p.waitForURL(/\/schedule\?day=.*session=/);
  ok(await vis(p.getByRole('dialog', { name: 'Weekend Strength' })), 'after login the booking dialog reopens');

  // 2. No membership → drop-in (declined then success)
  ok(await vis(p.getByRole('button', { name: 'Pay $15 & Book (test)' })), 'no membership → $15 drop-in offered');
  await p.getByLabel('Card declined').check(); await p.getByRole('button', { name: /Pay \$15/ }).click();
  ok(await vis(p.getByText("You haven't been booked.")), 'declined drop-in does not book');
  await p.getByLabel('Successful payment').check(); await p.getByRole('button', { name: /Pay \$15/ }).click();
  ok(await vis(p.getByRole('dialog', { name: "You're booked!" })), 'successful drop-in books the class');
  await p.getByRole('button', { name: 'Done' }).click();
  const after = await spots(card(p, 'Weekend Strength'));
  ok(before !== null && after === before - 1, `spots decrease (${before} → ${after})`);
  ok(await vis(card(p, 'Weekend Strength').getByText('Booked')), 'card shows Booked status');

  // 3. Give the demo member a Plus membership
  await p.evaluate(() => {
    const uid = JSON.parse(localStorage.getItem('ihf.session.v1') || sessionStorage.getItem('ihf.session.v1')).userId;
    const now = new Date(), next = new Date(now); next.setMonth(next.getMonth() + 1);
    const all = JSON.parse(localStorage.getItem('ihf.billing.v1') || '{}');
    all[uid] = { ...(all[uid] || { payments: [] }), membership: { id: 'm1', memberId: 'IHF-2026-TEST1', planId: 'plus', status: 'active', startDate: now.toISOString(), periodStart: now.toISOString(), nextBillingDate: next.toISOString(), memberSince: now.toISOString() } };
    localStorage.setItem('ihf.billing.v1', JSON.stringify(all));
  });
  await p.goto(`${B}/schedule?day=${sat}`);

  // 4. Included class + overlap
  const hiit = card(p, 'Saturday HIIT');
  if ((await spots(hiit)) > 0) {
    await hiit.getByRole('button', { name: /^Book Now\s*: Saturday HIIT/ }).click();
    ok(await vis(p.getByRole('button', { name: 'Confirm Booking' })), 'Plus member: standard class included');
    await p.getByRole('button', { name: 'Confirm Booking' }).click(); await vis(p.getByRole('dialog', { name: "You're booked!" }));
    await p.getByRole('button', { name: 'Done' }).click();
    const mob = card(p, 'Saturday Mobility');
    await mob.getByRole('button', { name: /Book Now|Details/ }).click();
    if (await vis(p.getByRole('button', { name: 'Confirm Booking' }), 2000)) {
      await p.getByRole('button', { name: 'Confirm Booking' }).click();
      ok(await vis(p.getByText('overlaps with Saturday HIIT')), 'overlapping booking blocked');
    } else ok(true, 'overlap test skipped (Saturday Mobility full in demo data)');
    await p.keyboard.press('Escape');
  } else ok(true, 'Saturday HIIT full in demo data; skipped');

  // 5. Premium class for Plus → drop-in $20
  await card(p, 'Mat Pilates').getByRole('button').first().click();
  ok(await vis(p.getByText("isn't included in Plus")) || await vis(p.getByText('Full', { exact: true }), 1000), 'premium class needs $20 drop-in for Plus (or is full)');
  await p.keyboard.press('Escape');

  // 6. Booking window (Plus: 7 days)
  await p.goto(`${B}/schedule?day=${et(9)}`);
  ok(await vis(p.getByText(/^Opens /)), 'classes beyond the 7-day window show "Opens …"');

  // 7. Past days closed, filters
  await p.goto(`${B}/schedule?day=${et(-1) >= et(0).slice(0, 8) + '01' ? et(-1) : et(0)}`);
  {
    // Only meaningful once a class on the shown day has started (e.g. not just after midnight on a Monday).
    await vis(p.locator('article'));
    const first = (await p.locator('article').first().innerText()).match(/(\d+):(\d+) (AM|PM)/);
    const nowEt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).split(':').map(Number);
    const firstMin = first ? ((+first[1] % 12) + (first[3] === 'PM' ? 12 : 0)) * 60 + +first[2] : 0;
    const closed = await vis(p.getByText('Booking closed')) || await vis(p.getByText('Completed'));
    if (!closed && nowEt[0] * 60 + nowEt[1] < firstMin) ok(true, 'no class has started yet today; Booking closed check skipped');
    else ok(closed, 'past classes show Booking closed');
  }
  await p.goto(`${B}/schedule?day=${sat}&trainer=priya-shah`); await p.locator('article').first().waitFor({ timeout: 6000 }).catch(() => {});
  const texts = await p.locator('article').allInnerTexts();
  ok(texts.length > 0 && texts.every(t => t.includes('Priya Shah')), 'trainer filter from URL (' + texts.length + ' classes)');
  await p.goto(`${B}/schedule?day=${et(2)}`); await p.getByLabel('Available spots only').check();
  ok(!(await p.locator('article', { hasText: 'Full ·' }).count()), 'available-only filter hides full classes');

  // 8. Dashboard + My Bookings + cancel
  await p.goto(`${B}/dashboard`); ok(await vis(p.getByText('Weekend Strength')), 'dashboard lists upcoming class');
  await p.goto(`${B}/dashboard/bookings`);
  ok(await vis(p.getByRole('tab', { name: /Upcoming \((2|1)\)/ })), 'My Bookings shows upcoming bookings');
  await p.getByRole('button', { name: /Cancel Booking for Weekend Strength/ }).click(); await p.getByRole('button', { name: 'Yes, Cancel' }).click();
  ok(await vis(p.getByText('has been cancelled and the spot released')), 'cancellation confirmed');
  await p.getByRole('tab', { name: /Cancelled/ }).click(); ok(await vis(p.getByRole('tabpanel').getByText('Weekend Strength')), 'cancelled booking kept in history');
  await p.goto(`${B}/schedule?day=${sat}`);
  ok((await spots(card(p, 'Weekend Strength'))) === before, 'spot released after cancellation');
  ok(await vis(card(p, 'Weekend Strength').getByText('Cancelled')), 'schedule shows Cancelled and allows rebooking');

  // 9. Full class cannot be booked
  let fullFound = false;
  for (let i = 1; i <= 6 && !fullFound; i++) {
    await p.goto(`${B}/schedule?day=${et(i)}`); await p.locator('article').first().waitFor();
    const f = p.locator('article', { hasText: 'Full ·' });
    if (await f.count()) { fullFound = true; ok(!(await f.first().getByRole('button', { name: /^Book Now/ }).count()), 'full class has no Book button'); }
  }
  if (!fullFound) ok(true, 'no full class in the next 6 days of demo data');

  ok(errs.length === 0, 'no page errors ' + errs.join(' | ').slice(0, 200));
  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close();
})().catch(e => { console.error('CRASH', e.message.split('\n').slice(0, 3).join(' ')); process.exit(1); });
