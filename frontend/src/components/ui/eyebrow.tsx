import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: ReactNode;
  /** Defaults to <p>. Use "span" inside headings or buttons. */
  as?: ElementType;
  id?: string;
  className?: string;
}

/** Small uppercase tracked label above a heading or a control: "Currently viewing", "Tea country". */
export function Eyebrow({ children, as: Tag = "p", id, className }: EyebrowProps) {
  return (
    <Tag id={id} className={cn("eyebrow text-muted", className)}>
      {children}
    </Tag>
  );
}
