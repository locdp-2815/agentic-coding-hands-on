"use client";

import { useTransition } from "react";
import { signInWithGoogle } from "@/src/lib/auth-actions";

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 18 18" aria-hidden>
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.71-1.57 2.68-3.89 2.68-6.62Z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.05l3.01-2.33Z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58Z" />
    </svg>
  );
}

/**
 * Google sign-in button. Shows a spinner + disables itself while the OAuth
 * flow is starting, which also prevents duplicate (double-click) submissions.
 * Covers Login test cases FUN_005, FUN_006, FUN_008.
 */
export function GoogleLoginButton({ label }: { label: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      aria-busy={pending}
      onClick={() => startTransition(() => signInWithGoogle())}
      className="inline-flex h-14 w-full max-w-sm items-center justify-center gap-3 rounded-full bg-brand px-6 font-semibold tracking-wide text-[#1a1206] shadow-[0_8px_28px_rgba(242,207,99,0.4)] transition-colors hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? (
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#1a1206]/40 border-t-[#1a1206]" />
      ) : null}
      <span>{label}</span>
      {!pending ? <GoogleIcon /> : null}
    </button>
  );
}
