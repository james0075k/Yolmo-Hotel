import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2.5 border font-sans font-medium whitespace-nowrap uppercase select-none",
    "tracking-button transition-[background-color,color,border-color] duration-(--duration-menu) ease-(--ease-steep)",
    "disabled:pointer-events-none disabled:opacity-40 aria-busy:cursor-progress",
  ],
  {
    variants: {
      variant: {
        /** Solid black, white text; hover inverts. Conversion actions: "Check availability", "Book now". */
        primary: "border-fg bg-fg text-on-fg hover:bg-page hover:text-fg",
        /** Same weight as primary for strong actions that aren't the page's main conversion. */
        solid: "border-fg bg-fg text-on-fg hover:bg-page hover:text-fg",
        /** 1px outline; hover fills. */
        secondary: "border-fg bg-transparent text-fg hover:bg-fg hover:text-on-fg",
        /** Text link with an underline that draws in. Pair with an arrow icon where it leads somewhere. */
        ghost: "link-draw h-auto! border-transparent px-0! py-1 text-fg",
        /** Over photography only: white outline, fills white on hover. */
        glass: "border-on-photo bg-transparent text-on-photo hover:bg-on-photo hover:text-shade",
      },
      size: {
        sm: "h-11 px-5 text-eyebrow", // 44px: still a full touch target
        md: "h-12 px-7 text-xs", // 48px
        lg: "h-13 px-9 text-xs", // 52px
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  /** Render the child element (e.g. a Link) with button styles. */
  asChild?: boolean;
  /** Shows a spinner, disables the button and sets aria-busy. */
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, asChild = false, loading = false, disabled, children, type, ...props },
  ref,
) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (asChild) {
    return (
      <Slot ref={ref} className={classes} {...props}>
        {children}
      </Slot>
    );
  }
  return (
    <button
      ref={ref}
      type={type ?? "button"}
      className={classes}
      disabled={disabled ?? loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <LoaderCircle aria-hidden className="size-4 animate-spin" strokeWidth={1.25} />}
      {children}
    </button>
  );
});
