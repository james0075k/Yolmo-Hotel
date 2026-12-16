import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Image cards: clip the photo and enable the hover zoom on children with `zoom-on-hover`. */
  media?: boolean;
}

/** Hairline-bordered surface with sharp corners. No shadow: the border and white space do the work. */
export function Card({ as: Tag = "article", media = false, className, ...props }: CardProps) {
  return (
    <Tag
      className={cn("border-line bg-surface flex flex-col border", media && "group overflow-hidden", className)}
      {...props}
    />
  );
}
