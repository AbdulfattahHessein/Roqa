import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "../password";
import { createSessionToken, readSessionToken } from "../session";

describe("password hashing", () => {
  it("accepts the right password and rejects a wrong one", () => {
    const stored = hashPassword("RoqaDemo2026!");
    expect(verifyPassword("RoqaDemo2026!", stored)).toBe(true);
    expect(verifyPassword("roqaDemo2026!", stored)).toBe(false);
  });

  it("never stores the password in clear", () => {
    const stored = hashPassword("secret-value");
    expect(stored.startsWith("scrypt:")).toBe(true);
    expect(stored).not.toContain("secret-value");
  });

  it("rejects a malformed hash instead of throwing", () => {
    expect(verifyPassword("x", "not-a-hash")).toBe(false);
  });
});

describe("session token", () => {
  it("round-trips a signed token", () => {
    const token = createSessionToken("admin@roqa.shop");
    expect(readSessionToken(token)?.sub).toBe("admin@roqa.shop");
  });

  it("rejects a tampered token", () => {
    const token = createSessionToken("admin@roqa.shop");
    const forged = Buffer.from(JSON.stringify({ sub: "attacker@x.com", exp: 9999999999 })).toString("base64url");
    expect(readSessionToken(`${forged}.${token.split(".")[1]}`)).toBeNull();
    expect(readSessionToken(`${token.split(".")[0]}.bad-signature`)).toBeNull();
  });

  it("rejects a missing token", () => {
    expect(readSessionToken(undefined)).toBeNull();
  });
});
