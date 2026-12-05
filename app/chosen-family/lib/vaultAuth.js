import crypto from "crypto";

export const VAULT_COOKIE_NAME = "chosen_family_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

// Simple in-memory IP brute-force throttle (10 failed attempts / 15 min)
const MAX_FAILED_ATTEMPTS = 10;
const WINDOW_MS = 15 * 60 * 1000;
const attemptStore = new Map();

function getSecret() {
  return (
    process.env.CHOSEN_FAMILY_AUTH_SECRET ||
    "chosen-family-local-keepsake-secret-set-env-in-prod"
  );
}

export function getClientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "local";
}

export function checkLoginRateLimit(key) {
  const now = Date.now();
  const record = attemptStore.get(key);
  if (!record || now > record.resetAt) {
    attemptStore.delete(key);
    return { allowed: true };
  }
  if (record.count >= MAX_FAILED_ATTEMPTS) {
    const retryAfterSec = Math.max(1, Math.ceil((record.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }
  return { allowed: true };
}

export function recordFailedLogin(key) {
  const now = Date.now();
  const record = attemptStore.get(key);
  if (!record || now > record.resetAt) {
    attemptStore.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    record.count += 1;
  }
}

export function clearFailedLogins(key) {
  attemptStore.delete(key);
}

export function createSessionToken(userId) {
  const payload = Buffer.from(
    JSON.stringify({
      sub: userId,
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    if (!decoded?.sub || typeof decoded.exp !== "number") return null;
    if (decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded.sub;
  } catch {
    return null;
  }
}

export function buildSessionCookie(token) {
  return {
    name: VAULT_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && !!process.env.VERCEL,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export function buildClearCookie() {
  return {
    name: VAULT_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && !!process.env.VERCEL,
    path: "/",
    maxAge: 0,
  };
}
