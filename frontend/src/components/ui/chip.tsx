import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-9 items-center gap-2 border px-4 py-1.5 text-caption tracking-wide transition-[background-color,color,border-color] duration-150";

interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /** Toggle chip (filters): renders a button with aria-pressed. */
  pressed: boolean;
  icon?: LucideIcon;
}

/** Filter/toggle chip. Inactive: hairline outline. Active: solid black. */
export function Chip({ pressed, icon: Icon, className, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        base,
        "min-h-11", // 44px tap target
        pressed
          ? "bg-fg text-on-fg border-fg"
          : "text-muted border-line-strong hover:border-fg hover:text-fg bg-transparent",
        className,
      )}
      {...props}
    >
      {Icon && <Icon aria-hidden className="size-4" strokeWidth={1.25} />}
      {children}
    </button>
  );
}

/** Static chip (amenity, tag). Not interactive. */
export function Tag({ icon: Icon, className, children }: { icon?: LucideIcon; className?: string; children: string }) {
  return (
    <span className={cn(base, "text-muted border-line bg-transparent", className)}>
      {Icon && <Icon aria-hidden className="text-subtle size-4" strokeWidth={1.25} />}
      {children}
    </span>
  );
}
