import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "ttm_admin_session";

// All three must be set in .env.local (and in the hosting environment).
// There are no fallbacks: without them, login is disabled.
const SECRET = process.env.ADMIN_SESSION_SECRET;
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

function sign(payloadB64) {
  if (!SECRET) throw new Error("ADMIN_SESSION_SECRET is not set");
  return crypto
    .createHmac("sha256", SECRET)
    .update(payloadB64)
    .digest("base64url");
}

export function signToken(payload) {
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${payloadB64}.${sign(payloadB64)}`;
}

export function createSessionToken(email) {
  return signToken({
    email,
    role: "admin",
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });
}

// The role must match, so a reader's token can never open the admin panel.
export function readToken(token, role) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  try {
    const expected = sign(payloadB64);
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const payload = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    );
    if (!payload.exp || payload.exp < Date.now()) return null;
    if (payload.role !== role) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return readToken(token, "admin");
}

export function getSessionCookieName() {
  return COOKIE_NAME;
}
