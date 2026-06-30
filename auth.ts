import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { ALLOWED_DOMAIN, isAllowedEmail, roleForEmail } from "@/src/lib/auth-policy";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  // JWT session: role is read from ADMIN_EMAILS at token-issue time, so removing an
  // admin from the allowlist takes effect on next sign-in / within this maxAge window.
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
  pages: { signIn: "/login", error: "/login" },
  providers: [
    Google({
      // `hd` is a Google hint to pre-filter the account chooser to the company domain.
      authorization: { params: { hd: ALLOWED_DOMAIN, prompt: "select_account" } },
    }),
  ],
  callbacks: {
    // Hard server-side gate: only verified @sun-asterisk.com accounts may sign in.
    async signIn({ profile }) {
      const verified = (profile as { email_verified?: boolean } | undefined)?.email_verified;
      return isAllowedEmail(profile?.email) && verified === true;
    },
    async jwt({ token }) {
      token.role = roleForEmail(token.email);
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = (token.role as "admin" | "user") ?? "user";
      }
      return session;
    },
  },
});
