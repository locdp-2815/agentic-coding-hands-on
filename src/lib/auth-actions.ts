"use server";

import { signIn, signOut } from "@/auth";

/** Start the Google OAuth flow; on success Auth.js redirects to the homepage. */
export async function signInWithGoogle(): Promise<void> {
  await signIn("google", { redirectTo: "/" });
}

/** Clear the session and return to the login screen. */
export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: "/login" });
}
