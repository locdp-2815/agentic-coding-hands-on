import { getTranslations } from "next-intl/server";
import { PlaceholderLayout } from "@/src/components/placeholder-page";

export default async function AboutPage() {
  const t = await getTranslations("common.nav");
  return <PlaceholderLayout title={t("generalStandards")} />;
}
