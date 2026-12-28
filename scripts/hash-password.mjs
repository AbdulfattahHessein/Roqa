import { randomBytes, scryptSync } from "node:crypto";

const plain = process.argv[2];
if (!plain) {
  console.error('usage: node scripts/hash-password.mjs "your-password"');
  process.exit(1);
}
const salt = randomBytes(16).toString("hex");
const hash = scryptSync(plain.normalize("NFKC"), salt, 64).toString("hex");
console.log(`scrypt:${salt}:${hash}`);
