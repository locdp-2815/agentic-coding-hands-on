/**
 * Pure authentication policy helpers — domain restriction + role resolution.
 * Kept separate from `auth.ts` so they are unit-testable without booting NextAuth.
 */

/** Company domain allowed to sign in. */
export const ALLOWED_DOMAIN = "sun-asterisk.com";

/** Emails granted the admin role (comma-separated env allowlist). */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

/** True only for verified-looking @sun-asterisk.com addresses. */
export function isAllowedEmail(email?: string | null): boolean {
  return !!email && email.toLowerCase().endsWith(`@${ALLOWED_DOMAIN}`);
}

export function roleForEmail(email?: string | null): "admin" | "user" {
  if (email && adminEmails().includes(email.toLowerCase())) return "admin";
  return "user";
}
