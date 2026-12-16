"use client";

import { useLocale } from "next-intl";
import { useCurrency } from "./currency";
import { formatEstimate, formatNPR, type DisplayCurrency } from "@/lib/money";
import { cn } from "@/lib/utils";

export { CurrencyProvider, useCurrency } from "./currency";

/* ── PriceTag ── */
interface PriceTagProps {
  amountPaisa: number;
  /** "per night", "per person" … (already translated) */
  unit?: string;
  /** "From" prefix (already translated) */
  prefix?: string;
  /** What's included, e.g. "Breakfast included, taxes extra" */
  note?: string;
  size?: "md" | "lg";
  className?: string;
}

/** "NPR 12,500 per night" in the display serif + optional "≈ USD 94" estimate in smaller grey text. */
export function PriceTag({ amountPaisa, unit, prefix, note, size = "md", className }: PriceTagProps) {
  const locale = useLocale() === "ne" ? "ne" : "en";
  const { currency, rates } = useCurrency();
  const rate = currency === "NPR" ? undefined : rates[currency];
  const estimate = currency !== "NPR" && rate ? formatEstimate(amountPaisa, currency, rate) : undefined;

  return (
    <div className={cn("flex flex-col", className)}>
      <p className="text-fg">
        {prefix && <span className="eyebrow text-muted me-2">{prefix}</span>}
        <span className={cn("font-display tabular-nums", size === "lg" ? "text-h3 font-light" : "text-h4")}>
          {formatNPR(amountPaisa, locale)}
        </span>
        {unit && <span className="text-subtle ms-1.5 text-sm">{unit}</span>}
      </p>
      {estimate && <p className="text-subtle text-caption tabular-nums">{estimate}</p>}
      {note && <p className="text-subtle text-caption mt-1">{note}</p>}
    </div>
  );
}

/* ── Switch ── */
export function CurrencySwitch({ label }: { label: string }) {
  const { currency, setCurrency, rates } = useCurrency();
  const options: DisplayCurrency[] = ["NPR", ...(Object.keys(rates) as Exclude<DisplayCurrency, "NPR">[])];
  return (
    <div role="radiogroup" aria-label={label} className="border-line-strong inline-flex border">
      {options.map((c) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={currency === c}
          onClick={() => {
            setCurrency(c);
          }}
          className={cn(
            "eyebrow min-h-11 min-w-16 px-3 transition-colors duration-150",
            currency === c ? "bg-fg text-on-fg" : "text-muted hover:text-fg",
          )}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
