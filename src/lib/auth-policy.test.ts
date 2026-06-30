import { afterEach, describe, expect, it, vi } from "vitest";
import { isAllowedEmail, roleForEmail } from "@/src/lib/auth-policy";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("isAllowedEmail (domain restriction — Login FUN_010/015)", () => {
  it("accepts @sun-asterisk.com addresses (case-insensitive)", () => {
    expect(isAllowedEmail("alice@sun-asterisk.com")).toBe(true);
    expect(isAllowedEmail("Alice@Sun-Asterisk.com")).toBe(true);
  });
  it("rejects other domains and empty values", () => {
    expect(isAllowedEmail("bob@gmail.com")).toBe(false);
    expect(isAllowedEmail("attacker@sun-asterisk.com.evil.com")).toBe(false);
    expect(isAllowedEmail(null)).toBe(false);
    expect(isAllowedEmail(undefined)).toBe(false);
  });
});

describe("roleForEmail (ADMIN_EMAILS allowlist)", () => {
  it("returns user when no allowlist", () => {
    vi.stubEnv("ADMIN_EMAILS", "");
    expect(roleForEmail("alice@sun-asterisk.com")).toBe("user");
  });
  it("returns admin for allowlisted emails (case-insensitive)", () => {
    vi.stubEnv("ADMIN_EMAILS", "boss@sun-asterisk.com, lead@sun-asterisk.com");
    expect(roleForEmail("BOSS@sun-asterisk.com")).toBe("admin");
    expect(roleForEmail("lead@sun-asterisk.com")).toBe("admin");
    expect(roleForEmail("alice@sun-asterisk.com")).toBe("user");
  });
});
