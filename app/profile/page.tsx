import { getTranslations } from "next-intl/server";
import { requireAuth } from "@/src/lib/session";
import { PlaceholderLayout } from "@/src/components/placeholder-page";

/** Profile — authenticated users only (redirects anonymous to /login). */
export default async function ProfilePage() {
  const session = await requireAuth();
  const t = await getTranslations("common.account");
  return (
    <PlaceholderLayout title={t("profile")}>
      <p className="mt-2 text-sm text-foreground/80">{session.user?.email}</p>
    </PlaceholderLayout>
  );
}
