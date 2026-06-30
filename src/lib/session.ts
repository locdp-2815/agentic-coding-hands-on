import { redirect } from "next/navigation";
import { auth } from "@/auth";
import type { Session } from "next-auth";

/** Current session or null. */
export async function getSession(): Promise<Session | null> {
  return auth();
}

export function isAdmin(session: Session | null): boolean {
  return session?.user?.role === "admin";
}

/** Require an authenticated user; redirect to /login otherwise. */
export async function requireAuth(): Promise<Session> {
  const session = await auth();
  if (!session) redirect("/login");
  return session;
}

/** Require an admin user; redirect home for non-admins, to login if anonymous. */
export async function requireAdmin(): Promise<Session> {
  const session = await auth();
  if (!session) redirect("/login");
  if (!isAdmin(session)) redirect("/");
  return session;
}
