"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Dropdown } from "@/src/components/ui/dropdown";
import { signOutAction } from "@/src/lib/auth-actions";

type Props = { name?: string | null; image?: string | null; isAdmin: boolean };

function Avatar({ name, image }: { name?: string | null; image?: string | null }) {
  if (image) {
    return (
      <Image
        src={image}
        alt={name ?? "Account"}
        width={36}
        height={36}
        className="h-9 w-9 rounded-full object-cover"
      />
    );
  }
  const initial = (name ?? "?").trim().charAt(0).toUpperCase() || "?";
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/20 text-sm font-semibold text-brand">
      {initial}
    </span>
  );
}

/** Account menu — Profile + Sign out, plus Admin Dashboard for admins (ID-36/37/38). */
export function AccountMenu({ name, image, isAdmin }: Props) {
  const t = useTranslations("common.account");
  const itemClass =
    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-foreground/90 hover:bg-white/5";

  return (
    <Dropdown
      label="Account menu"
      align="right"
      triggerClassName="inline-flex h-10 w-10 items-center justify-center rounded-full hover:ring-2 hover:ring-brand/50"
      trigger={<Avatar name={name} image={image} />}
    >
      <Link href="/profile" role="menuitem" className={itemClass}>
        {t("profile")}
      </Link>
      {isAdmin && (
        <Link href="/admin" role="menuitem" className={itemClass}>
          {t("adminDashboard")}
        </Link>
      )}
      <form action={signOutAction}>
        <button type="submit" role="menuitem" className={itemClass}>
          {t("signOut")}
        </button>
      </form>
    </Dropdown>
  );
}
