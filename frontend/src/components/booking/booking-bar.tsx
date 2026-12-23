"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { ArrowRightIcon } from "@/components/icons/animated";
import { Button } from "@/components/ui/button";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { GuestStepper } from "@/components/ui/guest-stepper";
import { useHoverActive } from "@/hooks/use-hover-active";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const iso = (d: Date) =>
  `${String(d.getFullYear())}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Search query for the booking flow (Phase 5 reads the same params — shareable links). */
export function bookingSearch(
  range: DateRange | undefined,
  adults: number,
  children: number,
  room?: string | null,
): string {
  const q = new URLSearchParams();
  if (range?.from) q.set("checkIn", iso(range.from));
  if (range?.to) q.set("checkOut", iso(range.to));
  q.set("adults", String(adults));
  if (children > 0) q.set("children", String(children));
  // The room the guest came from (room page): /book lists it first, marked as their choice.
  if (room) q.set("room", room);
  return q.toString();
}

const fromIso = (iso: string) => {
  const [y = 0, m = 1, d = 1] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

/** Dates + guests → /book. Check-in | Check-out | Guests | Check availability, hairline dividers. Floats with a soft
 * shadow on the hero photo; hairline-bordered elsewhere. `initial` prefills "change search". */
export function BookingBar({
  onPhoto = false,
  layout = "row",
  initial,
  room,
  className,
}: {
  onPhoto?: boolean;
  /** row = one line from 768px (hero, /book) · stacked = one column (room page sidebar card). */
  layout?: "row" | "stacked";
  initial?: { checkIn: string; checkOut: string; adults: number; children: number };
  /** Room type slug to carry into /book (room page, or a search changed after choosing a room). */
  room?: string | null;
  className?: string;
}) {
  const t = useTranslations("booking");
  const ui = useTranslations("ui");
  const router = useRouter();
  const [range, setRange] = useState<DateRange | undefined>(
    initial ? { from: fromIso(initial.checkIn), to: fromIso(initial.checkOut) } : undefined,
  );
  const [adults, setAdults] = useState(initial?.adults ?? 2);
  const [children, setChildren] = useState(initial?.children ?? 0);
  const [error, setError] = useState<string | null>(null);
  const cta = useHoverActive();

  const submit = () => {
    if (!range?.from || !range.to) {
      setError(t("needDates"));
      return;
    }
    setError(null);
    router.push(`/book?${bookingSearch(range, adults, children, room)}`);
  };

  const cell = cn("border-line border-b", layout === "row" && "md:border-e md:border-b-0");

  return (
    <form
      aria-label={t("label")}
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className={cn(
        "bg-surface text-fg grid",
        layout === "row" && "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]",
        onPhoto ? "shadow-float" : "border-line border",
        className,
      )}
    >
      <div className={cell}>
        <span id="bb-dates" className="sr-only">
          {t("dates")}
        </span>
        <DateRangePicker
          variant="split"
          aria-describedby={error ? "bb-error" : undefined}
          value={range}
          onChange={(r) => {
            setRange(r);
            if (r?.from && r.to) setError(null);
          }}
          labels={{
            placeholder: ui("dates.placeholder"),
            nights: (n) => ui("dates.nights", { n }),
            showBs: ui("dates.showBs"),
            previousMonth: ui("dates.previousMonth"),
            nextMonth: ui("dates.nextMonth"),
            done: ui("dates.done"),
            checkIn: ui("dates.checkIn"),
            checkOut: ui("dates.checkOut"),
          }}
        />
      </div>

      <div className={cell}>
        <PopoverPrimitive.Root>
          <PopoverPrimitive.Trigger className="hover:bg-wash flex h-full w-full flex-col justify-center gap-2 px-5 py-4 text-start transition-colors duration-150 md:px-6">
            <span className="eyebrow text-muted">{t("guests")}</span>
            <span className="flex items-center gap-2.5">
              <Users aria-hidden className="text-subtle size-[18px] shrink-0" strokeWidth={1.25} />
              <span className="truncate">{t("guestsSummary", { adults, children })}</span>
            </span>
          </PopoverPrimitive.Trigger>
          <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
              align="start"
              sideOffset={8}
              className="border-line bg-surface shadow-float z-50 flex w-80 flex-col gap-6 border p-6"
            >
              <GuestStepper
                label={ui("guests.adults")}
                hint={ui("guests.adultsHint")}
                value={adults}
                min={1}
                max={8}
                onChange={setAdults}
                incrementLabel={ui("guests.addAdult")}
                decrementLabel={ui("guests.removeAdult")}
              />
              <GuestStepper
                label={ui("guests.children")}
                hint={ui("guests.childrenHint")}
                value={children}
                max={6}
                onChange={setChildren}
                incrementLabel={ui("guests.addChild")}
                decrementLabel={ui("guests.removeChild")}
              />
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
      </div>

      <Button
        type="submit"
        size="lg"
        className={cn("m-2 h-auto min-h-14", layout === "row" && "md:m-3 md:px-10")}
        {...cta.bind}
      >
        {t("submit")}
        <ArrowRightIcon active={cta.active} size={16} />
      </Button>

      {error && (
        <p
          id="bb-error"
          role="alert"
          className={cn(
            "text-danger text-caption border-line border-t px-5 py-3 md:px-6",
            layout === "row" && "md:col-span-3",
          )}
        >
          {error}
        </p>
      )}
    </form>
  );
}
