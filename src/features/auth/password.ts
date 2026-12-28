import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const KEY_LENGTH = 64;

/** scrypt: no dependency, and the hash is self-describing (scheme:salt:hash). */
export function hashPassword(plain: string, salt = randomBytes(16).toString("hex")): string {
  const hash = scryptSync(plain.normalize("NFKC"), salt, KEY_LENGTH).toString("hex");
  return `scrypt:${salt}:${hash}`;
}

export function verifyPassword(plain: string, stored: string): boolean {
  const [scheme, salt, hash] = stored.split(":");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const candidate = scryptSync(plain.normalize("NFKC"), salt, KEY_LENGTH);
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

/**
 * The admin account comes from the environment: ADMIN_EMAIL + ADMIN_PASSWORD_HASH.
 * ADMIN_PASSWORD is accepted for local development only and is hashed at boot;
 * production must set the hash (npm run auth:hash).
 */
export function adminCredentials(): { email: string; passwordHash: string } | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const stored = process.env.ADMIN_PASSWORD_HASH?.trim();
  const plain = process.env.ADMIN_PASSWORD;
  if (!email) return null;
  if (stored) return { email, passwordHash: stored };
  if (plain) return { email, passwordHash: hashPassword(plain, "dev-salt") };
  return null;
}
