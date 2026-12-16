import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StepperStep {
  id: string;
  label: string;
}

interface StepperProps {
  steps: StepperStep[];
  /** Index of the current step (0-based). */
  current: number;
  /** Accessible name of the list, e.g. "Booking steps". */
  label: string;
  /** Screen-reader suffix for finished steps, e.g. "completed". */
  doneLabel: string;
  /** Phone caption, e.g. "Step 2 of 5" (shown under the circles, with the current label). */
  progressLabel?: string;
  className?: string;
}

/**
 * Numbered progress stepper with thin connectors. Current step: solid black. Done: black outline with a check.
 * Upcoming: grey. On phones the row is circles only and the current step is named in a caption underneath
 * (every label stays in the list for screen readers).
 */
export function Stepper({ steps, current, label, doneLabel, progressLabel, className }: StepperProps) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="flex items-center">
        {steps.map((step, i) => {
          const state = i < current ? "done" : i === current ? "current" : "todo";
          const last = i === steps.length - 1;
          return (
            <li
              key={step.id}
              aria-current={state === "current" ? "step" : undefined}
              className={cn("flex min-w-0 items-center", !last && "flex-1")}
            >
              <span className="flex shrink-0 items-center gap-3">
                <span
                  aria-hidden
                  className={cn(
                    "text-caption inline-flex size-8 shrink-0 items-center justify-center rounded-full border tabular-nums",
                    "transition-[background-color,border-color,color] duration-(--duration-menu)",
                    state === "current" && "border-fg bg-fg text-on-fg",
                    state === "done" && "border-fg text-fg",
                    state === "todo" && "border-line-strong text-subtle",
                  )}
                >
                  {state === "done" ? <Check className="size-3.5" strokeWidth={1.5} /> : i + 1}
                </span>
                <span
                  className={cn(
                    "eyebrow",
                    state === "current" ? "text-fg" : state === "done" ? "text-muted" : "text-subtle",
                    "max-md:sr-only",
                  )}
                >
                  {step.label}
                  {state === "done" && <span className="sr-only"> ({doneLabel})</span>}
                </span>
              </span>
              {!last && (
                <span
                  aria-hidden
                  className={cn("mx-3 h-px min-w-3 flex-1 md:mx-5", i < current ? "bg-fg" : "bg-line-strong/50")}
                />
              )}
            </li>
          );
        })}
      </ol>
      {steps[current] && (
        <p aria-hidden className="mt-4 flex items-baseline gap-3 md:hidden">
          {progressLabel && <span className="text-subtle text-caption">{progressLabel}</span>}
          <span className="eyebrow text-fg">{steps[current].label}</span>
        </p>
      )}
    </nav>
  );
}
