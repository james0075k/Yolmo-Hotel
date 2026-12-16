import { cn } from "@/lib/utils";

/** Loading placeholder: mist block with a slow shimmer (still in reduced motion). Pair with an aria-busy region or
 * visually hidden "Loading" text. Match the shape of what loads (e.g. aspect-[4/3] for a room image). */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("shimmer", className)} />;
}
