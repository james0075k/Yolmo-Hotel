import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const iconButtonVariants = cva(
  [
    "inline-flex size-11 shrink-0 items-center justify-center",
    "transition-[background-color,color,border-color] duration-150 ease-(--ease-steep)",
    "disabled:pointer-events-none disabled:opacity-40",
  ],
  {
    variants: {
      variant: {
        outline: "border border-line-strong bg-transparent text-fg hover:border-fg hover:bg-fg hover:text-on-fg",
        ghost: "text-fg hover:bg-wash",
        glass: "glass text-on-photo [--glass-bg:var(--glass-dark-bg)] [--glass-border:var(--glass-dark-border)]",
        solid: "bg-fg text-on-fg hover:bg-muted",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);

export interface IconButtonProps
  extends
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label">,
    VariantProps<typeof iconButtonVariants> {
  /** Required: icon-only buttons need an accessible name. */
  label: string;
  icon?: LucideIcon;
  /** Custom (e.g. animated) icon instead of `icon`. */
  children?: ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon: Icon, children, variant, className, type, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type ?? "button"}
      aria-label={label}
      title={label}
      className={cn(iconButtonVariants({ variant }), className)}
      {...props}
    >
      {children ?? (Icon ? <Icon aria-hidden className="size-5" strokeWidth={1.25} /> : null)}
    </button>
  );
});
