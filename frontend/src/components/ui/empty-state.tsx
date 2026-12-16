import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  /** One short serif line: "No rooms match those dates." */
  title: ReactNode;
  /** Optional one-sentence explanation or next step. */
  body?: ReactNode;
  /** One action (a Button or link styled with buttonVariants). */
  action?: ReactNode;
  /** "polite" for results that change after a search, so screen readers hear it. */
  live?: boolean;
  className?: string;
}

/** Empty / error / nothing-yet state: a serif message, a quiet line and one action. Hairline frame. */
export function EmptyState({ title, body, action, live = false, className }: EmptyStateProps) {
  return (
    <div
      role={live ? "status" : undefined}
      className={cn("border-line flex flex-col items-center gap-4 border px-6 py-16 text-center md:py-20", className)}
    >
      <p className="font-display text-h3 text-fg measure">{title}</p>
      {body && <p className="text-muted measure">{body}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
