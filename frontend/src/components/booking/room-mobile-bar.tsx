"use client";

import { buttonVariants } from "@/components/ui/button";
import { PriceTag } from "@/components/ui/price-tag";
import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Room page, below 1024px: the booking summary becomes a bar fixed to the bottom (price + one action), shown once the
 * first screen is scrolled past. Off-screen it is inert. The sidebar card takes over from 1024px.
 */
export function RoomMobileBar({
  slug,
  fromPaisa,
  labels,
}: {
  slug: string;
  fromPaisa: number;
  labels: { from: string; perNight: string; checkRates: string };
}) {
  const past = useScrolledPast(480);
  return (
    <div
      inert={!past}
      aria-hidden={!past}
      className={cn(
        "border-line bg-page fixed inset-x-0 bottom-0 z-30 border-t lg:hidden",
        "transition-transform duration-(--duration-sheet) ease-(--ease-mist)",
        past ? "translate-y-0" : "invisible translate-y-full transition-[transform,visibility]",
      )}
    >
      <div className="container-site flex items-center justify-between gap-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <PriceTag amountPaisa={fromPaisa} prefix={labels.from} unit={labels.perNight} />
        <Link
          href={`/book?room=${slug}`}
          prefetch={false}
          className={buttonVariants({ variant: "primary", size: "sm" })}
        >
          {labels.checkRates}
        </Link>
      </div>
    </div>
  );
}
