"use client";

import { Minus, Plus } from "lucide-react";
import { useId } from "react";
import { cn } from "@/lib/utils";

interface GuestStepperProps {
  label: string;
  hint?: string;
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  /** e.g. "Remove an adult" / "Add an adult" */
  decrementLabel: string;
  incrementLabel: string;
  className?: string;
}

/** Number of guests. Buttons have explicit names; the value is announced politely on change. */
export function GuestStepper({
  label,
  hint,
  value,
  min = 0,
  max,
  onChange,
  decrementLabel,
  incrementLabel,
  className,
}: GuestStepperProps) {
  const id = useId();
  const btn =
    "inline-flex size-11 items-center justify-center border border-line-strong text-fg transition-colors duration-150 hover:border-fg hover:bg-fg hover:text-on-fg disabled:opacity-35 disabled:hover:border-line-strong disabled:hover:bg-transparent disabled:hover:text-fg";
  return (
    <div
      role="group"
      aria-labelledby={`${id}-label`}
      className={cn("flex items-center justify-between gap-4", className)}
    >
      <div>
        <p id={`${id}-label`} className="text-fg">
          {label}
        </p>
        {hint && <p className="text-subtle text-caption">{hint}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className={btn}
          aria-label={decrementLabel}
          disabled={value <= min}
          onClick={() => {
            onChange(Math.max(min, value - 1));
          }}
        >
          <Minus aria-hidden className="size-4" strokeWidth={1.25} />
        </button>
        <output aria-live="polite" className="font-display text-h4 w-8 text-center tabular-nums">
          {value}
        </output>
        <button
          type="button"
          className={btn}
          aria-label={incrementLabel}
          disabled={value >= max}
          onClick={() => {
            onChange(Math.min(max, value + 1));
          }}
        >
          <Plus aria-hidden className="size-4" strokeWidth={1.25} />
        </button>
      </div>
    </div>
  );
}
