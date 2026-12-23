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
import { Select } from "@/components/ui/select";
import { useHoverActive } from "@/hooks/use-hover-active";
import { useRouter } from "@/i18n/navigation";
import { fromIsoDay, isoDay } from "@/lib/booking/url";
import { cn } from "@/lib/utils";

/** Query for /book (lib/booking/url.ts reads the same params — shareable links). */
export function bookingSearch(
  range: DateRange | undefined,
  adults: number,
  children: number,
  room?: string | null,
): string {
  const q = new URLSearchParams();
  // Both dates or neither: half a range would only confuse the dates step.
  if (range?.from && range.to) {
    q.set("checkIn", isoDay(range.from));
    q.set("checkOut", isoDay(range.to));
  }
  q.set("adults", String(adults));
  if (children > 0) q.set("children", String(children));
  // With a room, /book opens on dates and guests for it; without one it starts by choosing a room.
  if (room) q.set("room", room);
  return q.toString();
}

/**
 * Room | Check-in | Check-out | Guests | Check availability → /book, in the same order as the booking flow.
 * Pass `rooms` to show the room picker (landing page); pass `room` when the room is already known (room page).
 * Nothing is required: whatever is filled in is carried over and /book asks for the rest.
 * Floats with a soft shadow on the hero photo; hairline-bordered elsewhere.
 */
export function BookingBar({
  onPhoto = false,
  layout = "row",
  initial,
  room,
  rooms,
  className,
}: {
  onPhoto?: boolean;
  /** row = one line from 768px (hero, /book) · stacked = one column (room page sidebar card). */
  layout?: "row" | "stacked";
  initial?: { checkIn: string; checkOut: string; adults: number; children: number };
  /** Room type slug to carry into /book (room page). */
  room?: string | null;
  /** Room types to choose from (landing page). Shows the Room cell first. */
  rooms?: { slug: string; name: string }[];
  className?: string;
}) {
  const t = useTranslations("booking");
  const ui = useTranslations("ui");
  const router = useRouter();
  const [range, setRange] = useState<DateRange | undefined>(
    initial ? { from: fromIsoDay(initial.checkIn), to: fromIsoDay(initial.checkOut) } : undefined,
  );
  const [adults, setAdults] = useState(initial?.adults ?? 2);
  const [children, setChildren] = useState(initial?.children ?? 0);
  const [picked, setPicked] = useState<string | undefined>(undefined);
  const cta = useHoverActive();
  const withRooms = rooms !== undefined && rooms.length > 0;

  const submit = () => {
    router.push(`/book?${bookingSearch(range, adults, children, picked ?? room)}`);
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
        layout === "row" &&
          (withRooms
            ? "md:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)_minmax(0,1fr)_auto]"
            : "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]"),
        onPhoto ? "shadow-float" : "border-line border",
        className,
      )}
    >
      {withRooms && (
        <div className={cn(cell, "flex flex-col justify-center gap-1 px-5 py-3 md:px-6")}>
          <span id="bb-room" className="eyebrow text-muted">
            {t("room")}
          </span>
          <Select
            aria-label={t("room")}
            value={picked}
            onValueChange={setPicked}
            placeholder={t("roomPlaceholder")}
            options={rooms.map((r) => ({ value: r.slug, label: r.name }))}
            className="h-auto min-h-0 border-0 bg-transparent px-0 py-1 hover:bg-transparent"
          />
        </div>
      )}

      <div className={cell}>
        <span id="bb-dates" className="sr-only">
          {t("dates")}
        </span>
        <DateRangePicker
          variant="split"
          value={range}
          onChange={setRange}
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
    </form>
  );
}
