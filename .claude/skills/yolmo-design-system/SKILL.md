---
name: yolmo-design-system
description: Use for any UI work on Yolmo Hotel — components, pages, layout, colours, typography, photography, smoked panels over photos, animation, responsive behaviour, dark theme, or the admin UI look. Ensures every screen follows the "Ink on paper" black-and-white editorial design system.
---
# Design system rules
Source of truth: `docs/DESIGN_SYSTEM.md` (tokens, type, components). Replaced the old "mist over the tea rows"
system on 2026-12-16; `stitch/exports/` show older intent for structure only, not colour or type.

## Must
- Tokens only: role classes (`bg-page`, `bg-soft`, `text-fg`, `text-muted`, `text-subtle`, `border-line`,
  `border-line-strong`, `bg-fg text-on-fg`, `bg-band text-on-band`). No raw hex in components (`pnpm lint` fails).
- New code never uses the legacy aliases (`tea-shade`, `first-flush`, `terrace`, `mist`, `ink`, `cloud-slate`,
  `hairline`, `rhododendron`, `on-gold`).
- Monochrome. Colour comes from photography. Status colours (`danger`, `success`, `warning`, `info`) only where function
  needs them (errors, admin badges), never as decoration and never as the only signal.
- **Radius 0.** `rounded-full` only for tiny UI (stepper dots, toggles). 1px hairlines, no shadows except `shadow-float`
  on floating elements.
- Type: Cormorant Garamond (`font-display`) for page/section headings, light weight; Jost for everything else; Mukta
  for Nepali. Item titles in cards = `title-caps` (uppercase tracked sans) + arrow. Labels = `eyebrow` in `text-muted`.
  Uppercase only through CSS; message strings stay sentence case.
- Grey text uses `text-subtle` (#6B6B6B) or `text-muted`, never the raw #8A8A8A (fails AA for text).
- Buttons: `primary` (black, inverts on hover), `secondary` (outline, fills on hover), `ghost` (text link with
  drawn underline), `glass` (white outline over photos). 44–52px tall.
- Smoked panels (`<GlassPanel>`, `glass`) only over photos/video, never nested.
- Mobile first. Test 360, 390, 768, 1024, 1280, 1440. Tap targets ≥ 44px. Focus ring stays visible (global
  `:focus-visible`, don't override with `outline-none` without a replacement).
- Images: `next/image`, real `sizes`, alt text from data, `priority` only on the LCP image, `zoom-on-hover` on cards.
- Motion & icons: follow `yolmo-motion-icons`. Lucide at 1.25 stroke. Respect `prefers-reduced-motion`.
- Every interactive component: keyboard operable, correct ARIA, tested. Dark theme works with no extra classes.

## Must not
- Gold, green, cream, gradients as decoration, rounded cards, pill buttons, heavy or stacked shadows.
- Bouncy/springy motion, blur-in reveals, a different animation on every section.
- Small grey text on mist, colour-only status, hard-coded hex, `dark:` colour overrides (roles already swap).

## Composition patterns
- Section = SectionIntro (optional eyebrow + serif H2 + ≤ 2 sentence answer-first intro) + content + optional CTA.
- Rhythm: full-bleed photo → white editorial text (720px) → grid → mist band. Generous white space; when in doubt, more.
- Room cards: ImageCarousel (counter chip) → `title-caps` name + arrow → spec list with thin icons (bed, m² + sq.ft.,
  occupancy) inside a hairline card.
- Empty / error states: `<EmptyState>` (serif line + one action). Loading: `<Skeleton>` matching the final shape.
- Prices: `<PriceTag>` handles NPR formatting `NPR 12,500`, optional INR/USD estimate in smaller subtle text.

## Admin UI
Same tokens, utility over editorial: white content, off-white sidebar with uppercase section labels, active item
marked by a black start border, tables with hairline rows, 56px rows, uppercase grey headers, sticky header.
KPI cards with serif numbers. Status badges small, uppercase, muted status colours.
