import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Admin KPI: "Arrivals today 6", "Occupancy 72%". Same tokens, no glass, calm and dense. */
export function StatCard({
  label,
  value,
  change,
  icon: Icon,
  className,
}: {
  label: string;
  value: string;
  /** e.g. { text: "+8% vs last week", trend: "up" } */
  change?: { text: string; trend: "up" | "down" | "flat" };
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div className={cn("border-line bg-surface flex flex-col gap-3 border p-6", className)}>
      <p className="eyebrow text-subtle flex items-center gap-2">
        {Icon && <Icon aria-hidden className="text-muted size-4" strokeWidth={1.25} />}
        {label}
      </p>
      <p className="font-display text-fg text-h1 leading-none font-light tabular-nums">{value}</p>
      {change && (
        <p
          className={cn(
            "text-sm",
            change.trend === "up" && "text-success",
            change.trend === "down" && "text-danger",
            change.trend === "flat" && "text-muted",
          )}
        >
          {change.text}
        </p>
      )}
    </div>
  );
}
