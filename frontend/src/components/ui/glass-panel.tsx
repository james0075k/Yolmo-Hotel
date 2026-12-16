import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const tones = {
  /** Light smoke over darker photos. */
  light: "[--glass-bg:var(--glass-light-bg)] [--glass-border:var(--glass-light-border)]",
  /** Over bright photos. */
  dark: "[--glass-bg:var(--glass-dark-bg)] [--glass-border:var(--glass-dark-border)]",
  /** Deep smoke: use when the panel carries body text (guarantees contrast). */
  tea: "[--glass-bg:var(--glass-tea-bg)] [--glass-border:var(--glass-tea-border)]",
} as const;

interface GlassPanelProps extends HTMLAttributes<HTMLElement> {
  tone?: keyof typeof tones;
  as?: ElementType;
}

/**
 * Smoked panel. ONLY over photography or video (never on flat colour), never nested. Sharp corners.
 * Includes @supports and prefers-reduced-transparency fallbacks (see the `glass` utility).
 */
export function GlassPanel({ tone = "tea", as: Tag = "div", className, ...props }: GlassPanelProps) {
  return <Tag className={cn("glass on-photo", tones[tone], className)} {...props} />;
}
