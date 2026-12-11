/**
 * SIMULATED authentication service for the front-end prototype.
 *
 * Accounts live only in this browser's localStorage. Passwords are never
 * stored — only a salted PBKDF2 hash. Replace this module with a real
 * backend (e.g. Supabase Auth) without changing the pages that use it:
 * keep the same exported function signatures.
 */
import { hashPassword, randomHex, safeEqual } from "./crypto";
import { AuthError, type Session, type StoredUser, type User } from "./types";

const USERS = "ihf.users.v1";
const SESSION = "ihf.session.v1";
const RESETS = "ihf.resets.v1";
const EXPIRED_FLAG = "ihf.sessionExpired";

const REMEMBER_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const SHORT_MS = 12 * 60 * 60 * 1000; // 12 hours (browser session)
const RESET_MS = 30 * 60 * 1000; // 30 minutes

export const DEMO_ACCOUNT = { email: "demo@ironharbor.example", password: "Harbor2026!" };

const read = <T,>(storage: Storage, key: string, fallback: T): T => {
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (storage: Storage, key: string, value: unknown) => storage.setItem(key, JSON.stringify(value));

const normalise = (email: string) => email.trim().toLowerCase();
const strip = ({ passwordHash: _h, salt: _s, ...u }: StoredUser): User => u;
const users = () => read<StoredUser[]>(localStorage, USERS, []);
const saveUsers = (list: StoredUser[]) => write(localStorage, USERS, list);
/** Tiny artificial latency so loading states are visible and realistic. */
const pause = (ms = 450) => new Promise((r) => setTimeout(r, ms));

async function createRecord(input: { firstName: string; lastName: string; email: string; password: string }) {
  const salt = randomHex();
  return {
    id: crypto.randomUUID(),
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    email: normalise(input.email),
    phone: "",
    createdAt: new Date().toISOString(),
    notifications: { classReminders: true, orderUpdates: true, news: false },
    salt,
    passwordHash: await hashPassword(input.password, salt),
  } satisfies StoredUser;
}

/** Ensures the documented demo account exists in this browser. */
export async function seedDemoAccount() {
  const list = users();
  if (list.some((u) => u.email === DEMO_ACCOUNT.email)) return;
  const rec = await createRecord({ firstName: "Alex", lastName: "Rivera", email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password });
  saveUsers([...users(), rec]);
}

function startSession(userId: string, remember: boolean) {
  const s: Session = { userId, remember, expiresAt: Date.now() + (remember ? REMEMBER_MS : SHORT_MS) };
  // "Remember me" persists across browser restarts; otherwise only for this browser session.
  localStorage.removeItem(SESSION);
  sessionStorage.removeItem(SESSION);
  write(remember ? localStorage : sessionStorage, SESSION, s);
}

/** Returns the signed-in user, or null. Expired sessions are cleared and flagged. */
export function currentUser(): User | null {
  const s = read<Session | null>(sessionStorage, SESSION, null) ?? read<Session | null>(localStorage, SESSION, null);
  if (!s) return null;
  if (s.expiresAt < Date.now()) {
    localStorage.removeItem(SESSION);
    sessionStorage.removeItem(SESSION);
    sessionStorage.setItem(EXPIRED_FLAG, "1");
    return null;
  }
  const u = users().find((x) => x.id === s.userId);
  return u ? strip(u) : null;
}

/** True once after a session expired (so the login page can explain why). */
export function consumeExpiredFlag() {
  const v = sessionStorage.getItem(EXPIRED_FLAG) === "1";
  sessionStorage.removeItem(EXPIRED_FLAG);
  return v;
}

export async function signUp(input: { firstName: string; lastName: string; email: string; password: string }) {
  await pause();
  if (users().some((u) => u.email === normalise(input.email))) {
    throw new AuthError("email_taken", "An account with this email already exists.");
  }
  const rec = await createRecord(input);
  saveUsers([...users(), rec]);
  startSession(rec.id, true);
  return strip(rec);
}

export async function logIn(email: string, password: string, remember: boolean) {
  await pause();
  const u = users().find((x) => x.email === normalise(email));
  // Always hash, so timing doesn't reveal whether the email exists.
  const hash = await hashPassword(password, u?.salt ?? "no-user");
  if (!u || !safeEqual(hash, u.passwordHash)) {
    throw new AuthError("invalid_credentials", "That email and password don't match. Check them and try again.");
  }
  startSession(u.id, remember);
  return strip(u);
}

export function logOut() {
  localStorage.removeItem(SESSION);
  sessionStorage.removeItem(SESSION);
}

/**
 * Creates a reset token. A real backend would email it; this demo returns it
 * so the page can show the link on screen instead (no emails are sent).
 */
export async function requestPasswordReset(email: string) {
  await pause();
  const u = users().find((x) => x.email === normalise(email));
  if (!u) return null;
  const token = randomHex(24);
  const resets = read<Record<string, { userId: string; expiresAt: number }>>(localStorage, RESETS, {});
  resets[token] = { userId: u.id, expiresAt: Date.now() + RESET_MS };
  write(localStorage, RESETS, resets);
  return token;
}

export function checkResetToken(token: string) {
  const r = read<Record<string, { userId: string; expiresAt: number }>>(localStorage, RESETS, {})[token];
  if (!r) return "invalid" as const;
  if (r.expiresAt < Date.now()) return "expired" as const;
  return "valid" as const;
}

export async function resetPassword(token: string, password: string) {
  await pause();
  const resets = read<Record<string, { userId: string; expiresAt: number }>>(localStorage, RESETS, {});
  const r = resets[token];
  if (!r) throw new AuthError("invalid_token", "This reset link isn't valid. Request a new one.");
  if (r.expiresAt < Date.now()) throw new AuthError("expired_token", "This reset link has expired. Request a new one.");
  const list = users();
  const u = list.find((x) => x.id === r.userId);
  if (!u) throw new AuthError("invalid_token", "This reset link isn't valid. Request a new one.");
  u.salt = randomHex();
  u.passwordHash = await hashPassword(password, u.salt);
  saveUsers(list);
  delete resets[token];
  write(localStorage, RESETS, resets);
  logOut();
}

export async function updateProfile(userId: string, patch: Partial<Pick<User, "firstName" | "lastName" | "email" | "phone" | "notifications">>) {
  await pause(300);
  const list = users();
  const u = list.find((x) => x.id === userId);
  if (!u) throw new AuthError("unavailable", "We couldn't find your account. Please log in again.");
  if (patch.email && normalise(patch.email) !== u.email && list.some((x) => x.email === normalise(patch.email!))) {
    throw new AuthError("email_taken", "Another account already uses this email.");
  }
  Object.assign(u, { ...patch, ...(patch.email ? { email: normalise(patch.email) } : {}) });
  saveUsers(list);
  return strip(u);
}

export async function changePassword(userId: string, current: string, next: string) {
  await pause();
  const list = users();
  const u = list.find((x) => x.id === userId);
  if (!u) throw new AuthError("unavailable", "We couldn't find your account. Please log in again.");
  if (!safeEqual(await hashPassword(current, u.salt), u.passwordHash)) {
    throw new AuthError("wrong_password", "Your current password is incorrect.");
  }
  u.salt = randomHex();
  u.passwordHash = await hashPassword(next, u.salt);
  saveUsers(list);
}

export const STORAGE_KEYS = { USERS, SESSION };
