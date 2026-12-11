// Crawls every internal link reachable from the home page (logged in, so member pages are included) and reports broken ones.
const { chromium } = require('playwright');
const B = process.env.BASE || 'http://localhost:3000';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto(B + '/login'); await p.getByRole('button', { name: 'Use the demo account' }).click(); await p.getByRole('button', { name: 'Log In' }).click(); await p.waitForURL(/dashboard/);
  const base = new URL(B).pathname.replace(/\/$/, '');
  const seen = new Set(), queue = ['/'], broken = [];
  while (queue.length) {
    const path = queue.shift(); if (seen.has(path)) continue; seen.add(path);
    const res = await p.goto(B + path, { waitUntil: 'load' }); await p.waitForTimeout(250);
    const notFound = (res && res.status() === 404) || await p.getByText("This page isn't here").count();
    if (notFound) { broken.push(path); continue; }
    const hrefs = await p.$$eval('a[href]', as => as.map(a => a.getAttribute('href')));
    for (let h of hrefs) {
      if (!h || h.startsWith('#') || /^(mailto|tel|https?):/.test(h)) continue;
      if (base && h.startsWith(base)) h = h.slice(base.length) || '/';
      const clean = h.split('#')[0].split('?')[0] || '/';
      if (!seen.has(clean) && !queue.includes(clean)) queue.push(clean);
    }
  }
  console.log(`${seen.size} pages crawled; ${broken.length ? 'BROKEN: ' + broken.join(', ') : 'no broken internal links'}`);
  await b.close(); process.exit(broken.length ? 1 : 0);
})();
