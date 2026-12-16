import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionIntroProps {
  title: ReactNode;
  /** Optional small uppercase label above the title. Use sparingly: one per section at most. */
  eyebrow?: ReactNode;
  /** ≤ 2 sentences, answer-first (good for AEO). */
  intro?: ReactNode;
  action?: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "start" | "center";
  id?: string;
  className?: string;
}

/** Section heading (large light serif) + optional eyebrow + short answer-first intro + one optional action. */
export function SectionIntro({
  title,
  eyebrow,
  intro,
  action,
  as: H = "h2",
  align = "start",
  id,
  className,
}: SectionIntroProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-16",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-4", align === "center" && "items-center")}>
        {eyebrow && <p className="eyebrow text-muted">{eyebrow}</p>}
        <H id={id} className={H === "h1" ? "text-h1" : H === "h2" ? "text-h2" : "text-h3"}>
          {title}
        </H>
        {intro && <p className="text-muted text-lead measure font-light">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
