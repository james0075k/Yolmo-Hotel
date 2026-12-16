import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Boxed control: sharp corners, 1px border (≥ 3:1), black on focus. Used in booking, admin and most forms. */
export const fieldControlClasses = cn(
  "h-12 w-full rounded-none border border-line-strong bg-surface px-4 text-body text-fg",
  "placeholder:text-subtle transition-[border-color] duration-150",
  "hover:border-fg focus-visible:border-fg",
  "aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50",
);

/** Underline control: bottom border only (contact, newsletter). Pair with <UnderlineField> for the floating label. */
export const underlineControlClasses = cn(
  "peer h-12 w-full rounded-none border-0 border-b border-line-strong bg-transparent px-0 pt-4 text-body text-fg",
  "placeholder:text-transparent transition-[border-color] duration-150 focus-visible:outline-offset-4",
  "hover:border-fg focus-visible:border-fg",
  "aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50",
);

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input(
  { className, type, ...props },
  ref,
) {
  return <input ref={ref} type={type ?? "text"} className={cn(fieldControlClasses, className)} {...props} />;
});
