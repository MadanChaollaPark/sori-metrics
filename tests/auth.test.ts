import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "../src/lib/auth";

describe("auth (shipped scrypt helpers)", () => {
  it("hashes on the server and verifies the same password", () => {
    const stored = hashPassword("long-enough-secret");
    expect(stored.startsWith("scrypt$")).toBe(true);
    expect(verifyPassword("long-enough-secret", stored)).toBe(true);
    expect(verifyPassword("wrong-password", stored)).toBe(false);
  });
});
