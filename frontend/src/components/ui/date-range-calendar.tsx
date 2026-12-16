"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { createContext, useContext } from "react";
import { DayPicker, type DateRange, type DayButtonProps } from "react-day-picker";
import { bsDay, bsMonthYear } from "@/lib/nepali-date";

/*
 * The calendar itself (react-day-picker + BS conversion). Loaded only when a date picker opens, so pages with a
 * booking bar don't pay for it up front (date-range-picker.tsx imports this with next/dynamic).
 */

const BsContext = createContext<{ show: boolean; locale: "en" | "ne" }>({ show: false, locale: "en" });

/** Day cell: AD number, plus the BS day underneath when the toggle is on. Stable identity (focus is kept). */
function BsDayButton({ day, modifiers: _modifiers, children, ...rest }: DayButtonProps) {
  const { show, locale } = useContext(BsContext);
  return (
    <button {...rest}>
      <span className="flex flex-col items-center leading-none">
        <span>{children}</span>
        {show && (
          <span className="text-[0.625rem] leading-none opacity-70" aria-hidden>
            {bsDay(day.date, locale)}
          </span>
        )}
      </span>
    </button>
  );
}

export interface CalendarProps {
  value: DateRange | undefined;
  onChange: (range: DateRange | undefined) => void;
  disabled: Date[];
  wide: boolean;
  showBs: boolean;
  locale: "en" | "ne";
  labels: { previousMonth: string; nextMonth: string };
}

export default function DateRangeCalendar({ value, onChange, disabled, wide, showBs, locale, labels }: CalendarProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return (
    <BsContext.Provider value={{ show: showBs, locale }}>
      <DayPicker
        mode="range"
        selected={value}
        onSelect={onChange}
        numberOfMonths={wide ? 2 : 1}
        disabled={[{ before: today }, ...disabled]}
        excludeDisabled
        min={1}
        weekStartsOn={0}
        labels={{
          labelPrevious: () => labels.previousMonth,
          labelNext: () => labels.nextMonth,
        }}
        formatters={
          showBs
            ? {
                formatCaption: (month) =>
                  `${new Intl.DateTimeFormat(locale === "ne" ? "ne-NP" : "en-GB", { month: "long", year: "numeric" }).format(month)} · ${bsMonthYear(month, locale)}`,
              }
            : {}
        }
        components={{
          DayButton: BsDayButton,
          Chevron: ({ orientation }) =>
            orientation === "left" ? (
              <ChevronLeft aria-hidden className="size-5 rtl:rotate-180" strokeWidth={1.25} />
            ) : (
              <ChevronRight aria-hidden className="size-5 rtl:rotate-180" strokeWidth={1.25} />
            ),
        }}
        classNames={{
          root: "relative",
          months: "flex flex-col gap-8 md:flex-row md:gap-10",
          month: "flex flex-col gap-4",
          month_caption: "flex h-11 items-center justify-center px-12 text-center font-display text-h4 text-fg",
          nav: "absolute inset-x-0 top-0 flex justify-between",
          button_previous:
            "inline-flex size-11 items-center justify-center text-fg transition-colors hover:bg-wash disabled:opacity-25",
          button_next:
            "inline-flex size-11 items-center justify-center text-fg transition-colors hover:bg-wash disabled:opacity-25",
          month_grid: "border-collapse",
          weekdays: "flex",
          weekday: "w-11 pb-2 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-subtle",
          week: "flex mt-1",
          day: "size-11 p-0 text-center",
          day_button:
            "size-11 text-sm text-fg tabular-nums transition-colors duration-150 hover:bg-wash disabled:pointer-events-none disabled:cursor-not-allowed",
          // Today: thin outline (kept when selected: the fill sits inside it).
          today: "[&>button]:ring-1 [&>button]:ring-inset [&>button]:ring-fg",
          selected: "[&>button]:bg-fg [&>button]:text-on-fg [&>button]:hover:bg-fg",
          range_start: "bg-soft [&>button]:bg-fg [&>button]:text-on-fg",
          range_end: "bg-soft [&>button]:bg-fg [&>button]:text-on-fg",
          range_middle: "bg-soft [&>button]:bg-transparent! [&>button]:text-fg! [&>button]:hover:bg-line!",
          // Past + unavailable: greyed, struck through, not clickable (react-day-picker also sets disabled on the button).
          disabled: "[&>button]:text-subtle/60 [&>button]:line-through [&>button]:decoration-1",
          outside: "opacity-0 pointer-events-none",
          hidden: "invisible",
        }}
      />
    </BsContext.Provider>
  );
}
