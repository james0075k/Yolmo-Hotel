import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Visual stars + accessible text. `label` e.g. "Rated 4.5 out of 5" (translated by the caller). */
export function RatingStars({ value, label, className }: { value: number; label: string; className?: string }) {
  const clamped = Math.max(0, Math.min(5, value));
  return (
    <span role="img" aria-label={label} className={cn("inline-flex items-center gap-0.5", className)}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, clamped - i)); // 0, 0.5 or 1 for this star
        return (
          <span key={i} className="relative inline-block size-3.5">
            <Star aria-hidden className="text-line-strong absolute inset-0 size-3.5" strokeWidth={1.25} />
            {fill > 0 && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${String(fill * 100)}%` }}>
                <Star aria-hidden className="fill-fg text-fg size-3.5" strokeWidth={1.25} />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
