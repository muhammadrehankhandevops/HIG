import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto";

/* Single admin account, configured with ADMIN_EMAIL and ADMIN_PASSWORD_HASH (see .env.example;
   create the hash with `npm run admin:password`). The session is a signed, expiring cookie. No
   Next.js imports here: proxy.ts uses this file too. */

export const SESSION_COOKIE = "hig_admin";
export const SESSION_SECONDS = 7 * 24 * 60 * 60;

function account() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const [scheme, salt, hash] = process.env.ADMIN_PASSWORD_HASH?.trim().split(":") ?? [];
  if (!email || scheme !== "scrypt" || !salt || !/^[a-f0-9]{128}$/.test(hash ?? "")) return null;
  return { email, salt, hash };
}

export const isAdminConfigured = () => account() !== null;

const sha256 = (s: string) => createHash("sha256").update(s).digest();

export function checkCredentials(email: string, password: string): boolean {
  const acc = account();
  if (!acc) return false;
  // Always run scrypt, so a wrong email takes as long as a wrong password.
  const passwordOk = timingSafeEqual(scryptSync(password, acc.salt, 64), Buffer.from(acc.hash, "hex"));
  const emailOk = timingSafeEqual(sha256(email.trim().toLowerCase()), sha256(acc.email));
  return passwordOk && emailOk;
}

/* The key comes from the stored hash (which has a random salt), so changing the admin email or
   password signs every device out. */
function sign(expires: string): string | null {
  const acc = account();
  if (!acc) return null;
  return createHmac("sha256", sha256(`hig-admin-session|${acc.email}|${acc.salt}|${acc.hash}`))
    .update(expires)
    .digest("hex");
}

export function createToken(): string | null {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  const signature = sign(expires);
  return signature && `${expires}.${signature}`;
}

export function verifyToken(token: string | undefined): boolean {
  const match = /^(\d{13})\.([a-f0-9]{64})$/.exec(token ?? "");
  if (!match) return false;
  const signature = sign(match[1]);
  if (!signature) return false;
  return timingSafeEqual(Buffer.from(match[2]), Buffer.from(signature)) && Number(match[1]) > Date.now();
}
