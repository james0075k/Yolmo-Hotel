"use client";

import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Mobile-only bottom bar with the one action that matters: "Book now".
 * Appears after the first screen, hidden inside the booking flow. Solid black so it reads on photos and on white.
 *
 * CSS transform transition (compositor only, no animation library in the shared bundle). While off-screen it is
 * `inert`: not focusable, not announced.
 */
export function StickyBookBar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const past = useScrolledPast(480);
  if (pathname.startsWith("/book") || pathname.startsWith("/my-booking")) return null;
  // Room pages have their own bar (price + "Check rates" for that room): RoomMobileBar.
  if (/^\/rooms\/[^/]+$/.test(pathname)) return null;

  return (
    <div
      data-state={past ? "shown" : "hidden"}
      inert={!past}
      aria-hidden={!past}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 md:hidden",
        "transition-transform duration-350 ease-(--ease-mist)",
        past ? "translate-y-0" : "invisible translate-y-[calc(100%+1.5rem)] transition-[transform,visibility]",
      )}
    >
      <div className="bg-page text-fg border-line border-t flex items-center justify-between gap-3 py-2 ps-5 pe-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <p className="eyebrow text-muted leading-snug">{t("bookBarText")}</p>
        {/* No viewport prefetch: the bar is mounted (off-screen) on every page and /book is a heavy route. */}
        <Link href="/book" prefetch={false} className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}>
          {t("bookNow")}
        </Link>
      </div>
    </div>
  );
}
