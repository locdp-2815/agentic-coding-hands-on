"use client";

import { useTranslations } from "next-intl";
import { Dropdown } from "@/src/components/ui/dropdown";

/** Notification bell with unread badge + placeholder panel (authed-only). */
export function NotificationBell({ unreadCount = 0 }: { unreadCount?: number }) {
  const t = useTranslations("common");
  const hasUnread = unreadCount > 0;

  return (
    <Dropdown
      label="Notifications"
      align="right"
      triggerClassName="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-white/10"
      trigger={
        <span className="relative inline-flex">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Zm4 10a2 2 0 0 0 4 0"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          {hasUnread && (
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-background" />
          )}
        </span>
      }
    >
      <div className="px-3 py-3 text-sm text-muted">{t("placeholder.body")}</div>
    </Dropdown>
  );
}
