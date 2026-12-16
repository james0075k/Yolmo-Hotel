"use client";

import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./language-switch";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";
import { overlayRoutes, primaryNav } from "./nav-items";

/** Serif wordmark with a small tracked place line. */
export function Wordmark({ onPhoto }: { onPhoto: boolean }) {
  const t = useTranslations("site");
  return (
    <Link href="/" className="flex flex-col items-start leading-none" aria-label={t("homeLink")}>
      <span
        className={cn(
          "font-display text-[1.75rem] font-light tracking-[0.06em]",
          onPhoto ? "text-on-photo" : "text-fg",
        )}
      >
        Yolmo
      </span>
      <span className={cn("eyebrow mt-1 text-[0.5625rem]", onPhoto ? "text-on-photo/85" : "text-muted")}>
        {t("place")}
      </span>
    </Link>
  );
}

/**
 * Sticky header. On overlay routes (hero photo underneath) it starts transparent with white text and turns solid
 * white with a hairline after 24px of scroll. Elsewhere it is solid from the start. Heroes pull up under it with
 * -mt-(--header-h). Full nav from 1280px; below that the full-screen menu (5 tracked links don't fit at 1024).
 */
export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const scrolled = useScrolledPast(24);
  const overlay = overlayRoutes.has(pathname) && !scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-(--header-h) border-b transition-[background-color,border-color,color] duration-(--duration-sheet) ease-(--ease-steep)",
        overlay ? "on-photo border-transparent bg-transparent" : "border-line bg-page text-fg",
      )}
    >
      <div className="container-site flex h-full items-center justify-between gap-6">
        <Wordmark onPhoto={overlay} />

        <nav aria-label={t("primary")} className="hidden xl:block">
          <ul className="flex items-center gap-2">
            {primaryNav.map((item) => {
              const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className="eyebrow inline-flex min-h-11 items-center px-3"
                  >
                    <span className="link-draw py-1">{t(item.key)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle onPhoto={overlay} />
          <LanguageSwitch className="hidden sm:inline-flex" />
          <Link
            href="/book"
            className={cn(
              buttonVariants({ variant: overlay ? "glass" : "primary", size: "sm" }),
              "ms-2 hidden sm:inline-flex",
            )}
          >
            {t("bookNow")}
          </Link>
          <MobileNav onPhoto={overlay} />
        </div>
      </div>
    </header>
  );
}
