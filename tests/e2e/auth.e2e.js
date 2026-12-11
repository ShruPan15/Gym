const { chromium } = require('playwright');
const B = process.env.BASE || 'http://localhost:3000';
let pass = 0, fail = 0;
const vis = (l) => l.first().waitFor({ timeout: 5000 }).then(() => true).catch(() => false);
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));

  // 1. Protected route
  await p.goto(B + '/dashboard'); await p.waitForURL(/\/login\?next=%2Fdashboard/);
  ok(await vis(p.getByText('Please log in to continue.')), 'anonymous /dashboard redirects to login with notice');

  // 2. Signup validation
  await p.goto(B + '/signup'); await p.getByRole('button', { name: 'Create Account' }).click();
  ok(await vis(p.getByText('Enter your first name.')) && await vis(p.getByText('Please accept the Terms')), 'empty signup shows inline errors');
  ok(await p.evaluate(() => document.activeElement?.id) === 'signup-firstName', 'focus moves to first invalid field');
  await p.fill('#signup-firstName', 'Sam'); await p.fill('#signup-lastName', 'Taylor');
  await p.fill('#signup-email', 'sam@example.com'); await p.fill('#signup-password', 'short');
  await p.fill('#signup-confirm', 'other'); await p.getByRole('button', { name: 'Create Account' }).click();
  ok(await vis(p.getByText("doesn't meet all the requirements")), 'weak password rejected');
  await p.fill('#signup-password', 'Lifting2026'); await p.fill('#signup-confirm', 'Lifting2027');
  await p.getByRole('button', { name: 'Create Account' }).click();
  ok(await vis(p.getByText("Passwords don't match.")), 'mismatched confirm rejected');
  await p.fill('#signup-confirm', 'Lifting2026'); await p.check('#signup-terms');
  await p.getByRole('button', { name: 'Create Account' }).click();
  await p.waitForURL(B + '/dashboard');
  ok(await p.getByRole('heading', { level: 1 }).innerText().then(t => /SAM/i.test(t)), 'signup lands on personalised dashboard');
  ok(await vis(p.getByRole('button', { name: /Sam/ })), 'navbar shows account menu');

  // 3. No plaintext password stored
  const store = await p.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }));
  ok(!store.includes('Lifting2026'), 'password not stored in browser storage');

  // 4. Profile update persists
  await p.goto(B + '/dashboard/profile'); await p.fill('#p-phone', 'abc'); await p.getByRole('button', { name: 'Save Details' }).click();
  ok(await vis(p.getByText('Enter a valid phone number.')), 'invalid phone rejected');
  await p.fill('#p-firstName', 'Samira'); await p.fill('#p-phone', '+1 555 010 2030'); await p.getByRole('button', { name: 'Save Details' }).click();
  await p.getByText('Your details have been saved.').waitFor();
  await p.reload(); await p.waitForSelector('#p-firstName');
  ok(await p.inputValue('#p-firstName') === 'Samira', 'profile change persists after refresh');

  // 5. Change password: wrong current
  await p.fill('#pw-current', 'nope1234'); await p.fill('#pw-next', 'NewPass2026'); await p.fill('#pw-confirm', 'NewPass2026');
  await p.getByRole('button', { name: 'Change Password' }).click();
  ok(await vis(p.getByText('Your current password is incorrect.')), 'wrong current password rejected');

  // 6. Logout
  await p.getByRole('button', { name: /Samira/ }).click(); await p.getByRole('menuitem', { name: 'Log out' }).click();
  await p.waitForURL(/loggedout=1/);
  ok(await vis(p.getByText("You've been logged out")), 'logout shows confirmation');
  await p.goto(B + '/dashboard'); await p.waitForURL(/\/login/); ok(true, 'dashboard protected after logout');

  // 7. Wrong password, then duplicate email
  await p.goto(B + '/login'); await p.fill('input[type=email]', 'sam@example.com'); await p.fill('#login-password', 'WrongPass1');
  await p.getByRole('button', { name: 'Log In' }).click();
  ok(await vis(p.getByText("That email and password don't match")), 'invalid credentials error');
  await p.goto(B + '/signup'); await p.fill('#signup-firstName', 'X'); await p.fill('#signup-lastName', 'Y');
  await p.fill('#signup-email', 'SAM@example.com'); await p.fill('#signup-password', 'Abcdefg1'); await p.fill('#signup-confirm', 'Abcdefg1'); await p.check('#signup-terms');
  await p.getByRole('button', { name: 'Create Account' }).click();
  ok(await vis(p.getByText('An account with this email already exists.')), 'duplicate email (case-insensitive) rejected');

  // 8. Forgot + reset password
  await p.goto(B + '/forgot-password'); await p.fill('#forgot-email', 'sam@example.com'); await p.getByRole('button', { name: 'Send Reset Link' }).click();
  await p.getByRole('link', { name: 'Open reset link' }).click(); await p.waitForURL(/reset-password\?token=/);
  const resetUrl = p.url();
  await p.fill('#reset-password', 'Rebuilt2026'); await p.fill('#reset-confirm', 'Rebuilt2026'); await p.getByRole('button', { name: 'Update Password' }).click();
  await p.waitForURL(/reset=1/); ok(await vis(p.getByText('Your password has been updated')), 'reset flow completes');
  await p.goto(resetUrl); ok(await vis(p.getByText('invalid or has already been used')), 'reset token is single-use');
  await p.goto(B + '/login'); await p.fill('input[type=email]', 'sam@example.com'); await p.fill('#login-password', 'Lifting2026');
  await p.getByRole('button', { name: 'Log In' }).click(); ok(await vis(p.getByText("don't match")), 'old password no longer works');

  // 9. Redirect back to intended action + "remember me" off uses session storage
  await p.goto(B + '/login?next=' + encodeURIComponent('/membership/checkout?plan=plus'));
  ok(await vis(p.getByText('checkout for the Plus membership')), 'login explains the preserved plan selection');
  await p.fill('input[type=email]', 'sam@example.com'); await p.fill('#login-password', 'Rebuilt2026'); await p.uncheck('text=Remember me');
  await p.getByRole('button', { name: 'Log In' }).click(); await p.waitForURL(/\/membership\/checkout\?plan=plus/);
  ok(true, 'login redirects back to intended page');
  ok(await p.evaluate(() => !!sessionStorage.getItem('ihf.session.v1') && !localStorage.getItem('ihf.session.v1')), '"remember me" off keeps session in sessionStorage only');

  // 10. Already logged in visiting /login goes to next
  await p.goto(B + '/login'); await p.waitForURL(B + '/dashboard'); ok(true, 'logged-in user visiting /login goes to dashboard');

  // 11. Open redirect blocked + demo account + expired session
  const p2 = await (await b.newContext()).newPage();
  await p2.goto(B + '/login?next=' + encodeURIComponent('//evil.example'));
  await p2.getByRole('button', { name: 'Use the demo account' }).click(); await p2.getByRole('button', { name: 'Log In' }).click();
  await p2.waitForURL(B + '/dashboard'); ok(true, 'demo account works and unsafe next is ignored');
  await p2.evaluate(() => { const k = 'ihf.session.v1'; const s = JSON.parse(localStorage.getItem(k)); s.expiresAt = Date.now() - 1; localStorage.setItem(k, JSON.stringify(s)); });
  await p2.goto(B + '/dashboard'); await p2.waitForURL(/\/login/);
  ok(await vis(p2.getByText('Your session has expired')), 'expired session explained on login');

  // 12. Cross-tab logout (remembered session shared across tabs)
  await p2.goto(B + '/login'); await p2.getByRole('button', { name: 'Use the demo account' }).click(); await p2.getByRole('button', { name: 'Log In' }).click();
  await p2.waitForURL(B + '/dashboard');
  const t2 = await p2.context().newPage(); await t2.goto(B + '/dashboard/profile'); await t2.getByRole('button', { name: 'Log Out', exact: true }).click();
  await p2.waitForURL(/\/login/, { timeout: 5000 }).then(() => ok(true, 'logout in one tab logs out the other tab')).catch(() => ok(false, 'cross-tab logout'));
  ok(errs.length === 0, 'no page errors ' + errs.join('|'));
  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close();
})().catch(e => { console.error('CRASH', e.message); process.exit(1); });
