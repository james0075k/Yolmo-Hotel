# Design System — "Ink on paper" (black & white editorial)

> Replaced "Mist over the tea rows" (gold, green, frosted glass) on 2026-12-16 at the owner's request
> (redesign branch `redesign/bw-luxury`). The old system is in git history (`main` before the redesign).

## 1. Idea
Quiet luxury, like a printed hotel book: big photography carries all the colour, the page itself is black ink on
white paper. Generous white space, a light high-contrast serif for headlines, a clean geometric sans for everything
else, uppercase tracked labels, hairline rules, sharp corners. Nothing shouts; nothing bounces.

Inspired by the feel of large luxury-hotel sites (fourseasons.com): structure and restraint only. No borrowed wording,
images, logos or assets. Yolmo keeps its own name, content and Ilam tea-country story.

**Signature moment:** the home hero: full-viewport photo/video, dark gradient, large light serif headline, and the
floating booking bar (Check-in | Check-out | Guests | Check availability) overlapping the bottom edge.

## 2. Colour tokens (`src/styles/tokens.css`)
**Palette** (plain CSS vars, never used directly in components):
| Var | Value | Use |
|---|---|---|
| `--black` | #0A0A0A | primary text, solid buttons, dark sections |
| `--ink` | #1A1A1A | dark surfaces, footer |
| `--charcoal` | #3A3A3A | secondary text |
| `--grey` | #8A8A8A | icons, control borders (3.4:1: OK for non-text, **not** for text) |
| `--grey-text` | #6B6B6B | meta text, placeholders (5.3:1). Brief's #8A8A8A failed AA for text |
| `--line` | #E5E5E5 | hairline dividers |
| `--mist` | #F5F5F3 | soft section background (warm off-white) |
| `--white` | #FFFFFF | page |

**Roles** (Tailwind colours, swap in the dark theme, so components never need `dark:` for colour):
`page` · `soft` · `surface` · `fg` (text + solid fills) · `on-fg` · `muted` (charcoal) · `subtle` (grey-text) ·
`line` · `line-strong` (control borders ≥ 3:1) · `wash` (hover) · `scrim` · `on-photo` · fixed: `band` / `on-band` /
`band-muted` (footer), `shade` (lightbox, carousel chips).

**Status colours, functional only** (errors, success, admin booking badges): `danger` #9B2C2C, `success` #2F6B45,
`warning` #8A6116, `info` #3A4A5C. Muted, low saturation. Colour is never decoration and never the only signal.

**Dark theme** ("printed in reverse"): page #0A0A0A, fg #F5F5F3, muted #C2C2C2, subtle #9A9A9A, line #2A2A2A.
Every pair ≥ 4.5:1. Follows the phone, remembered toggle (lib/theme.ts). Admin stays light.

The old brand names (`tea-shade`, `first-flush`, `terrace`, `mist`, `ink`, `cloud-slate`, `hairline`, `rhododendron`,
`on-gold`, `rounded-card/glass/input`) are gone. `tests/unit/theme.test.tsx` fails if one comes back. Admin status
badges use the muted `success` / `warning` / `danger` / `info` Badge tones (dot + hairline outline).

## 3. Typography
- **Display: Cormorant Garamond** 300/400/500 (`font-display`): h1/h2 at 300, h3/h4 at 400. Tight leading (1.05–1.2).
- **UI/body: Jost** 300/400/500 (`font-sans`): body 16px / 1.7, measure ≤ 70ch (`measure`); editorial blocks 720px
  (`measure-editorial`). 300 only for large leads.
- **Nepali: Mukta** (not preloaded), headings at 500.
- Scale: h1 38px → 72px, h2 34 → 52, h3 26 → 32, h4 22, lead 19, body 16, caption 13, eyebrow 11.
- **Eyebrow** (`eyebrow` utility / `<Eyebrow>`): Jost 11px, 500, UPPERCASE, tracking 0.28em, `text-muted` (never
  `subtle`: 11px text needs the stronger contrast).
- **Title rule (one rule, everywhere):** page and section headings are **large serif**. Item titles inside cards and
  lists (room names, experience names) are **uppercase tracked sans** (`title-caps`, 13px, 0.24em) followed by an arrow.
- Buttons: Jost 500, 12px, uppercase, tracking 0.2em.
- Copy stays sentence case in the messages; uppercase is applied by CSS only.

## 4. Photography & smoked panels
- Photography carries the colour: full-bleed, `next/image` with real `sizes`, `priority` only on the LCP image,
  `bg-soft` frame while loading.
- Image cards zoom 1.03 over 600ms on hover (`zoom-on-hover` inside a `group`).
- The old frosted glass is now a **flat smoked panel** (`glass` utility / `<GlassPanel>`): translucent black,
  8px blur, hairline edge, no rim/sheen, sharp corners, only over photos. Fallbacks for no backdrop-filter and
  `prefers-reduced-transparency` stay.
- Carousel counter: "1 / 3" with thin chevrons on a smoked chip, bottom-right of the photo (`<ImageCarousel>`).

## 5. Shape, space, elevation
- **Radius 0 everywhere.** `rounded-full` only for tiny UI: stepper dots, toggles.
- 8px grid. Section padding 120px desktop / 72px mobile (`section-y`). Max content 1280px (`container-site`).
- 1px hairlines (`border-line`) instead of shadows. One soft shadow (`shadow-float`) for floating things only:
  booking bar, dropdowns, toasts.
- Controls: boxed inputs (1px `line-strong`, black on focus, 48px) for booking/admin; **underline inputs with a
  floating label** (`<UnderlineField>`) for contact and newsletter.
- Focus: 2px outline in `fg`, 3px offset, page-coloured halo: visible on white, black and photos.

## 6. Motion & icons
Full rules and code patterns: `.claude/skills/yolmo-motion-icons`. Summary:
- **Slow and refined:** fade + 16–24px rise on scroll, 500–800ms, ease-out (`--ease-mist`). State changes 150–300ms
  (`--ease-steep`). No bounce, no spin, no blur-in.
- Underlines draw in from the start edge (`link-draw`); buttons invert (black ↔ white) on hover.
- Lenis smooth scroll (public site), GSAP for at most 2–3 scroll stories, Motion for UI, dotLottie for the booking
  success moment. Reduced motion: same content and order, no movement, no Lenis, no pinning.
- **Icons:** Lucide only, **1.25px stroke**, 16–18px in UI, `text-subtle` or `currentColor`, always `aria-hidden`
  next to a visible or sr-only label.

## 7. Core components (`/styleguide`)
Primitives: Button (primary / solid / secondary / ghost text link / glass-over-photo), IconButton, Eyebrow,
SectionIntro (serif heading + optional eyebrow), Card, Input / Select / Field, UnderlineField, DateRangePicker
(Nepali BS toggle), GuestStepper, Chip, Badge, Tabs, Accordion, Dialog, Sheet, Toast (black bar, bottom-centre),
Tooltip, Skeleton (mist shimmer), EmptyState, Stepper (numbered, thin connectors), ImageCarousel (counter chip),
CollectionSlider, GlassPanel (smoked), MediaCard, RoomCard, ExperienceCard, PriceTag, RatingStars, ReviewCard,
Breadcrumbs, MapEmbed (greyscale), WeatherChip, Gallery/Lightbox.
Layout: Header (transparent over hero → white with hairline), full-screen black mobile menu, StickyBookBar, Footer (ink).
Admin: DataTable, StatCard (serif numbers), Calendar grid, FormLayout, ImageUploader, RichTextEditor.

## 8. Page section map (from the client PDF)
| Client note | Section / page |
|---|---|
| "Yolmo Hotel Collections — Room types / Tea lounge & tasting / Private dining & event" + "image sliding" | Home `CollectionSlider` (3 large swipeable cards) |
| "Room types" | `/rooms` + `/rooms/[slug]` (gallery, size, bed, view, amenities, rate plans, book) |
| "Tea testing" (= tasting) | `/tea-lounge` — House of Ilam tea lounge, masterclass booking with slots |
| "The Magic of the Ilam" | Home band + `/magic-of-ilam` — tea culture, waterfall & forest walks, cycling to Buddha park, tea & cheese factories |
| "Things to do in Ilam" | `/experiences` grid: tea tasting, masterclass, cheese tasting, tea factory, cheese factory, waterfall, tea garden, Buddha park |
| "Dining" | `/dining`: breakfast, lunch & dinner, open BBQ |
| "Fax" (= FAQ) | `/faq` + FAQ block on home, with FAQPage schema |

## 9. Responsive
Mobile first at 360px; check 390, 768, 1024, 1280, 1440. No horizontal scroll. Touch targets ≥ 44px.
Mobile: sticky bottom "Book" bar, full-screen black menu, swipe carousels, booking summary becomes a bottom bar.

## 10. Build notes
**Engineering notes learned in Phase 2**
- `cn()` uses `extendTailwindMerge` with our tokens. Plain tailwind-merge treats `text-body` (size) and `text-mist` (colour) as
  one group and drops one — that made dark button labels invisible. Regression test in `tests/unit/cn.test.ts`.
- Components that react to reduced motion must render the **same element type** in both modes; swapping elements after
  hydration remounts the content (caught by E2E). `[data-mist]` is forced visible by CSS for reduced motion and `<noscript>`.
- The transparent header is only allowed on routes that really have a hero (`overlayRoutes`); axe caught white-on-mist on `/`.
- Raw colours are blocked by `scripts/check-tokens.mjs` (part of `pnpm lint`); unavoidable literals need a `token-ok:` comment.
- Admin DataTable, Calendar grid (rooms × dates), ImageUploader and RichTextEditor (Tiptap) are built in **Phase 6**
  with real data; Phase 2 ships StatCard and FormLayout.
