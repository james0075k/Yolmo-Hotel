import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva("eyebrow inline-flex items-center gap-1 px-2.5 py-1", {
  variants: {
    tone: {
      neutral: "border border-line text-muted",
      /** Emphasis (offers, "Best rate"): solid black. */
      gold: "bg-fg text-on-fg",
      /** Rare: "Last 2 rooms", sale. Functional colour. */
      alert: "bg-danger text-on-fg",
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
