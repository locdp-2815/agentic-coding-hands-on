import { redirect } from "next/navigation";
import { getSession } from "@/src/lib/session";
import { LoginScreen } from "@/src/components/login/login-screen";

/** `/login` — redirects authenticated users to the homepage (Login TC_ACC_002). */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await getSession()) redirect("/");
  const { error } = await searchParams;
  return <LoginScreen error={error} />;
}
