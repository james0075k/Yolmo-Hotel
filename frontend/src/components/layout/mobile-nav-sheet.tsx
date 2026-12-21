"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties, RefObject } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetClose } from "@/components/ui/sheet";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./language-switch";
import { primaryNav, secondaryNav } from "./nav-items";

/** Each link rises in a beat after the one above it (CSS only; reduced motion turns it off globally). */
const stagger = (i: number): CSSProperties => ({ animationDelay: `${String(120 + i * 45)}ms` });
const rise = "animate-[rise-in_var(--duration-reveal)_var(--ease-mist)_both]";

/**
 * Full-screen black menu for < 1280px: large serif links, quiet secondary links, language and Book now.
 * Loaded on demand by MobileNav (keeps Radix Dialog out of the first-load bundle). Radix locks body scroll and Lenis
 * stops while open (Sheet). Closes on navigation.
 */
export default function MobileNavSheet({
  open,
  onOpenChange,
  returnFocusRef,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <Sheet
      side="full"
      title={t("menu")}
      hideTitle
      open={open}
      onOpenChange={onOpenChange}
      returnFocusRef={returnFocusRef}
      className="bg-page text-fg px-6 pt-5 shadow-none sm:px-10"
    >
      <nav aria-label={t("primary")} className="mx-auto flex h-full w-full max-w-3xl flex-col pt-6 sm:pt-12">
        <ul className="flex flex-col">
          {primaryNav.map((item, i) => (
            <li key={item.key} className={rise} style={stagger(i)}>
              <SheetClose asChild>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="font-display text-fg aria-[current=page]:text-muted flex min-h-14 items-center text-[clamp(2.25rem,8vw,3.5rem)] leading-tight font-light"
                >
                  {t(item.key)}
                </Link>
              </SheetClose>
            </li>
          ))}
        </ul>
        <ul
          className={cn("border-line mt-10 grid grid-cols-2 gap-x-6 border-t pt-8", rise)}
          style={stagger(primaryNav.length)}
        >
          {secondaryNav.map((item) => (
            <li key={item.key}>
              <SheetClose asChild>
                <Link href={item.href} className="eyebrow text-muted hover:text-fg flex min-h-11 items-center">
                  {t(item.key)}
                </Link>
              </SheetClose>
            </li>
          ))}
        </ul>
        <div
          className={cn("mt-auto flex items-center justify-between gap-4 pt-10 pb-2", rise)}
          style={stagger(primaryNav.length + 1)}
        >
          <LanguageSwitch className="text-fg -ms-3" />
          <SheetClose asChild>
            <Link href="/book" className={buttonVariants({ variant: "secondary" })}>
              {t("bookNow")}
            </Link>
          </SheetClose>
        </div>
      </nav>
    </Sheet>
  );
}
