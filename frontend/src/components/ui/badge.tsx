import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva("eyebrow inline-flex items-center gap-1.5 px-2.5 py-1 whitespace-nowrap", {
  variants: {
    tone: {
      neutral: "border border-line text-muted",
      /** Emphasis (offers, "Best rate"): solid black. */
      gold: "bg-fg text-on-fg",
      /** Rare: "Last 2 rooms", sale. Functional colour. */
      alert: "bg-danger text-on-fg",
      /** Admin status (muted): hairline outline, a coloured dot, status-coloured text (each ≥ 4.5:1). */
      success:
        "border border-line text-success before:size-1.5 before:rounded-full before:bg-current before:content-['']",
      warning:
        "border border-line text-warning before:size-1.5 before:rounded-full before:bg-current before:content-['']",
      danger:
        "border border-danger/40 text-danger before:size-1.5 before:rounded-full before:bg-current before:content-['']",
      info: "border border-line text-info before:size-1.5 before:rounded-full before:bg-current before:content-['']",
      /** Over photography. */
      photo: "glass text-on-photo [--glass-bg:var(--glass-tea-bg)] [--glass-border:var(--glass-tea-border)]",
    },
  },
  defaultVariants: { tone: "neutral" },
});

export function Badge({
  tone,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
