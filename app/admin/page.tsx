import { getTranslations } from "next-intl/server";
import { requireAdmin } from "@/src/lib/session";
import { PlaceholderLayout } from "@/src/components/placeholder-page";

/** Admin Dashboard — admin role only (non-admins redirected home). */
export default async function AdminPage() {
  await requireAdmin();
  const t = await getTranslations("common.account");
  return <PlaceholderLayout title={t("adminDashboard")} />;
}
