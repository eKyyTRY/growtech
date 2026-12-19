import {
  createHash,
  createHmac,
  randomBytes,
  scrypt,
  timingSafeEqual,
  type ScryptOptions,
} from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { pool, query } from "@/lib/db";
import { SITE } from "@/lib/site";

const COOKIE_NAME = "gt_admin";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
const RESET_TOKEN_MINUTES = 15;
const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const SCRYPT_KEY_LENGTH = 64;
const SCRYPT_OPTIONS: ScryptOptions = {
  N: SCRYPT_N,
  r: SCRYPT_R,
  p: SCRYPT_P,
  maxmem: 64 * 1024 * 1024,
};

type AdminCredential = {
  id: number;
  email: string;
  password_hash: string;
  session_version: number;
};

function adminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? "growtech";
}

function defaultAdminEmail(): string {
  return (process.env.ADMIN_EMAIL?.trim() || SITE.email).toLowerCase();
}

function sessionSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    createHash("sha256").update(`growtech-session:${adminPassword()}`).digest("hex")
  );
}

function sign(value: string): string {
  return createHmac("sha256", sessionSecret()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

function safeEqualText(a: string, b: string): boolean {
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right);
}

function deriveKey(
  password: string,
  salt: Buffer,
  keyLength: number,
  options: ScryptOptions
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keyLength, options, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey);
    });
  });
}

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const derived = await deriveKey(password, salt, SCRYPT_KEY_LENGTH, SCRYPT_OPTIONS);
  return [
    "scrypt",
    SCRYPT_N,
    SCRYPT_R,
    SCRYPT_P,
    salt.toString("base64url"),
    derived.toString("base64url"),
  ].join("$");
}

async function verifyPasswordHash(password: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const n = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  if (!Number.isInteger(n) || !Number.isInteger(r) || !Number.isInteger(p)) return false;
  if (n <= 0 || r <= 0 || p <= 0 || n > 1_048_576 || r > 32 || p > 16) return false;
  try {
    const salt = Buffer.from(parts[4], "base64url");
    const expected = Buffer.from(parts[5], "base64url");
    if (salt.length < 8 || expected.length < 16) return false;
    const derived = await deriveKey(password, salt, expected.length, {
      N: n,
      r,
      p,
      maxmem: 64 * 1024 * 1024,
    });
    return safeEqual(derived.toString("base64url"), expected.toString("base64url"));
  } catch {
    return false;
  }
}

export async function ensureAdminCredential(): Promise<AdminCredential> {
  const existing = await query<AdminCredential>(
    "select id, email, password_hash, session_version from admin_credentials where id = 1"
  );
  if (existing[0]) return existing[0];

  const hash = await hashPassword(adminPassword());
  await query(
    `insert into admin_credentials (id, email, password_hash, session_version)
     values (1, $1, $2, 1)
     on conflict (id) do nothing`,
    [defaultAdminEmail(), hash]
  );
  const created = await query<AdminCredential>(
    "select id, email, password_hash, session_version from admin_credentials where id = 1"
  );
  if (!created[0]) throw new Error("Kredensial admin tidak dapat dibuat.");
  return created[0];
}

export async function verifyPassword(input: string): Promise<boolean> {
  if (typeof input !== "string" || input.length === 0 || input.length > 256) return false;
  const credential = await ensureAdminCredential();
  return verifyPasswordHash(input, credential.password_hash);
}

export function validateNewPassword(
  password: string,
  confirm: string,
  current?: string
): string | null {
  if (password.length < 10) return "Password baru minimal 10 karakter.";
  if (password.length > 128) return "Password baru maksimal 128 karakter.";
  if (password !== confirm) return "Konfirmasi password belum sama.";
  if (current !== undefined && password === current) {
    return "Password baru harus berbeda dari password saat ini.";
  }
  return null;
}

export async function updateAdminPassword(password: string): Promise<number> {
  const hash = await hashPassword(password);
  const rows = await query<{ session_version: number }>(
    `update admin_credentials
     set password_hash = $1, session_version = session_version + 1, updated_at = now()
     where id = 1
     returning session_version`,
    [hash]
  );
  if (!rows[0]) throw new Error("Kredensial admin tidak ditemukan.");
  return rows[0].session_version;
}

export async function createSession(version?: number): Promise<void> {
  const sessionVersion = version ?? (await ensureAdminCredential()).session_version;
  const expires = Date.now() + MAX_AGE_SECONDS * 1000;
  const payload = `${expires}.${sessionVersion}`;
  const token = `${payload}.${sign(payload)}`;
  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function isAdmin(): Promise<boolean> {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return false;

  const [expiresRaw, versionRaw, signature] = token.split(".");
  if (!expiresRaw || !versionRaw || !signature) return false;

  const expires = Number(expiresRaw);
  const version = Number(versionRaw);
  if (!Number.isFinite(expires) || !Number.isInteger(version) || expires < Date.now()) {
    return false;
  }
  if (!safeEqual(sign(`${expiresRaw}.${versionRaw}`), signature)) return false;

  const credential = await ensureAdminCredential();
  return version === credential.session_version;
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

/* ------------------------------------------------------------------ */
/* Reset password                                                      */
/* ------------------------------------------------------------------ */

function hashResetToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function validResetTokenFormat(token: string): boolean {
  return /^[A-Za-z0-9_-]{43}$/.test(token);
}

export async function createPasswordResetToken(
  emailInput: string
): Promise<{ token: string; email: string } | null> {
  const credential = await ensureAdminCredential();
  const email = emailInput.trim().toLowerCase();
  if (!email || !safeEqualText(email, credential.email.toLowerCase())) return null;

  const token = randomBytes(32).toString("base64url");
  await query(
    "update admin_password_reset_tokens set used_at = now() where used_at is null"
  );
  await query(
    `insert into admin_password_reset_tokens (token_hash, expires_at)
     values ($1, now() + ($2 || ' minutes')::interval)`,
    [hashResetToken(token), RESET_TOKEN_MINUTES]
  );
  return { token, email: credential.email };
}

export async function isResetTokenValid(token: string): Promise<boolean> {
  if (!validResetTokenFormat(token)) return false;
  const rows = await query<{ id: number }>(
    `select id from admin_password_reset_tokens
     where token_hash = $1 and used_at is null and expires_at > now()`,
    [hashResetToken(token)]
  );
  return rows.length > 0;
}

export async function resetPasswordWithToken(
  token: string,
  password: string
): Promise<boolean> {
  if (!validResetTokenFormat(token)) return false;
  const passwordHash = await hashPassword(password);
  const client = await pool.connect();
  try {
    await client.query("begin");
    const found = await client.query<{ id: number }>(
      `select id from admin_password_reset_tokens
       where token_hash = $1 and used_at is null and expires_at > now()
       for update`,
      [hashResetToken(token)]
    );
    if (found.rows.length === 0) {
      await client.query("rollback");
      return false;
    }
    await client.query(
      `update admin_credentials
       set password_hash = $1, session_version = session_version + 1, updated_at = now()
       where id = 1`,
      [passwordHash]
    );
    await client.query(
      "update admin_password_reset_tokens set used_at = now() where id = $1 or used_at is null",
      [found.rows[0].id]
    );
    await client.query("commit");
    return true;
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
}

/* ------------------------------------------------------------------ */
/* Pembatasan percobaan                                                */
/* ------------------------------------------------------------------ */

type AttemptStore = Map<string, number[]>;
type RateScope = "login" | "forgot" | "reset";

const RATE_LIMITS: Record<RateScope, { max: number; windowMs: number }> = {
  login: { max: 5, windowMs: 60_000 },
  forgot: { max: 5, windowMs: 15 * 60_000 },
  reset: { max: 5, windowMs: 15 * 60_000 },
};

const globalForAuth = globalThis as unknown as { rateAttempts?: AttemptStore };
const attempts: AttemptStore =
  globalForAuth.rateAttempts ?? (globalForAuth.rateAttempts = new Map());

async function clientKey(scope: RateScope): Promise<string> {
  const store = await headers();
  const forwarded = store.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "lokal";
  return `${scope}:${ip}`;
}

function recent(key: string, windowMs: number): number[] {
  const now = Date.now();
  const list = (attempts.get(key) ?? []).filter((time) => now - time < windowMs);
  if (list.length === 0) attempts.delete(key);
  else attempts.set(key, list);
  return list;
}

async function limited(scope: RateScope): Promise<boolean> {
  const key = await clientKey(scope);
  return recent(key, RATE_LIMITS[scope].windowMs).length >= RATE_LIMITS[scope].max;
}

async function record(scope: RateScope): Promise<void> {
  const key = await clientKey(scope);
  const list = recent(key, RATE_LIMITS[scope].windowMs);
  list.push(Date.now());
  attempts.set(key, list);
}

async function clear(scope: RateScope): Promise<void> {
  attempts.delete(await clientKey(scope));
}

export async function tooManyAttempts(): Promise<boolean> {
  return limited("login");
}

export async function recordFailedAttempt(): Promise<void> {
  await record("login");
}

export async function clearAttempts(): Promise<void> {
  await clear("login");
}

export async function tooManyForgotAttempts(): Promise<boolean> {
  return limited("forgot");
}

export async function recordForgotAttempt(): Promise<void> {
  await record("forgot");
}

export async function tooManyResetAttempts(): Promise<boolean> {
  return limited("reset");
}

export async function recordResetAttempt(): Promise<void> {
  await record("reset");
}

export async function clearResetAttempts(): Promise<void> {
  await clear("reset");
}
