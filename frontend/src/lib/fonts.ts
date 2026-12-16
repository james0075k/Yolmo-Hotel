import { Cormorant_Garamond, Jost, Mukta } from "next/font/google";

/** Display: headings only. High-contrast editorial serif, used light (300) at large sizes. */
export const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-cormorant",
  adjustFontFallback: true,
});

/** Text + UI: clean geometric sans. 300 for large leads, 400 body, 500 labels/buttons. */
export const jost = Jost({
  weight: ["300", "400", "500"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-jost",
});

/**
 * Nepali (Devanagari). Not preloaded: the browser only downloads it on /ne pages where it is used.
 * display "optional": because it can't be preloaded, a late swap reflowed every Nepali page (CLS 0.09, budget 0.05).
 * With "optional" the browser uses Mukta if it arrives within ~100 ms, otherwise keeps the system Devanagari font for
 * that page view (no shift) — Mukta is cached for the next page. Phase 7 performance pass, 2026-12-01.
 */
export const mukta = Mukta({
  weight: ["400", "500", "600"],
  subsets: ["devanagari", "latin"],
  display: "optional",
  preload: false,
  variable: "--font-mukta",
});

export const fontVariables = `${cormorant.variable} ${jost.variable} ${mukta.variable}`;
