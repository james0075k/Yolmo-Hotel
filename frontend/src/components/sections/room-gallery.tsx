"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLenisLock } from "@/hooks/use-lenis-lock";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { duration, ease } from "@/lib/motion";
import type { Img } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

interface Labels {
  gallery: string;
  /** Template with {n} and {total}. */
  open: string;
  close: string;
  prev: string;
  next: string;
}

/** How far the photo inside a slide drifts against the drag (fraction of the slide width). */
const PARALLAX = 0.14;
type EmblaCarouselType = NonNullable<ReturnType<typeof useEmblaCarousel>[1]>;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Room photos as a drag/swipe slider: wide slides with the next one peeking in, the photo drifting slightly against
 * the movement (parallax), a "01 / 05" counter with a progress line and arrow buttons. Tapping a slide opens the
 * full-screen view (Radix Dialog: focus trap, Esc, focus return). Reduced motion: no parallax, instant slides.
 */
export function RoomGallery({ images, labels }: { images: Img[]; labels: Labels }) {
  const reduce = usePrefersReducedMotion();
  const total = images.length;
  const [viewportRef, embla] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    duration: reduce ? 1 : 32,
    skipSnaps: false,
  });
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(total > 1);
  const [progress, setProgress] = useState(0);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  useLenisLock(open !== null);

  const sync = useCallback((api: EmblaCarouselType) => {
    setSelected(api.selectedScrollSnap());
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, []);

  const parallax = useCallback(
    (api: EmblaCarouselType) => {
      const p = Math.max(0, Math.min(1, api.scrollProgress()));
      setProgress(p);
      if (reduce) return;
      const snaps = api.scrollSnapList();
      api.slideNodes().forEach((_, i) => {
        const layer = layers.current[i];
        const snap = snaps[api.internalEngine().slideRegistry.findIndex((group) => group.includes(i))] ?? 0;
        if (layer) layer.style.transform = `translate3d(${String((snap - p) * -PARALLAX * 100)}%, 0, 0)`;
      });
    },
    [reduce],
  );

  useEffect(() => {
    if (!embla) return;
    sync(embla);
    parallax(embla);
    embla.on("select", sync).on("reInit", sync).on("scroll", parallax).on("reInit", parallax);
    return () => {
      embla.off("select", sync).off("reInit", sync).off("scroll", parallax).off("reInit", parallax);
    };
  }, [embla, sync, parallax]);

  const current = open === null ? null : images[open];
  const step = (d: number) => {
    setOpen((i) => (i === null ? i : (i + d + total) % total));
  };
  const openLabel = (i: number) =>
    `${labels.open.replace("{n}", String(i + 1)).replace("{total}", String(total))}: ${images[i]?.alt ?? ""}`;

  return (
    <section aria-label={labels.gallery} aria-roledescription={total > 1 ? "carousel" : undefined}>
      <div ref={viewportRef} className="overflow-hidden">
        <ul className="-ms-3 flex touch-pan-y md:-ms-5">
          {images.map((img, i) => (
            <li
              key={`${img.url}-${String(i)}`}
              aria-roledescription={total > 1 ? "slide" : undefined}
              aria-label={total > 1 ? `${String(i + 1)} / ${String(total)}` : undefined}
              className={cn(
                "min-w-0 shrink-0 grow-0 ps-3 md:ps-5",
                total > 1 ? "basis-[88%] md:basis-[78%] lg:basis-[72%]" : "basis-full",
              )}
            >
              <button
                type="button"
                onClick={() => {
                  setOpen(i);
                }}
                aria-label={openLabel(i)}
                className="group bg-soft relative block aspect-[4/3] w-full overflow-hidden md:aspect-[16/9]"
              >
                <div
                  ref={(el) => {
                    layers.current[i] = el;
                  }}
                  className={cn("absolute inset-y-0 will-change-transform", reduce ? "inset-x-0" : "-inset-x-[14%]")}
                >
                  <Image
                    src={img.url}
                    alt=""
                    fill
                    priority={i === 0}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    sizes={total > 1 ? "(min-width: 1024px) 72vw, 88vw" : "100vw"}
                    className="object-cover"
                  />
                </div>
                <span
                  aria-hidden
                  className="glass text-on-photo absolute end-4 bottom-4 inline-flex size-11 items-center justify-center opacity-0 transition-opacity duration-(--duration-menu) group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="size-[18px]" strokeWidth={1.25} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {total > 1 && (
        <div className="mt-6 flex items-center gap-6 md:mt-8">
          {/* The photos are a sequence, so the counter is numbered. */}
          <p className="text-fg shrink-0 text-sm tracking-[0.2em] tabular-nums" aria-live="polite">
            <span className="sr-only">
              {labels.open.replace("{n}", String(selected + 1)).replace("{total}", String(total))}
            </span>
            <span aria-hidden>
              {pad(selected + 1)} <span className="text-subtle">/ {pad(total)}</span>
            </span>
          </p>
          <div aria-hidden className="bg-line relative h-px flex-1 overflow-hidden">
            <div
              className="bg-fg absolute inset-y-0 start-0 w-full origin-left rtl:origin-right"
              style={{ transform: `scaleX(${String(Math.max(progress, 1 / total))})` }}
            />
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label={labels.prev}
              disabled={!canPrev}
              onClick={() => embla?.scrollPrev()}
              className="border-line hover:border-fg inline-flex size-11 items-center justify-center border transition-colors duration-(--duration-hover) disabled:opacity-40"
            >
              <ArrowLeft aria-hidden className="size-[18px] rtl:rotate-180" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              aria-label={labels.next}
              disabled={!canNext}
              onClick={() => embla?.scrollNext()}
              className="border-line hover:border-fg inline-flex size-11 items-center justify-center border transition-colors duration-(--duration-hover) disabled:opacity-40"
            >
              <ArrowRight aria-hidden className="size-[18px] rtl:rotate-180" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      )}

      <DialogPrimitive.Root
        open={open !== null}
        onOpenChange={(o) => {
          if (!o) {
            if (open !== null) embla?.scrollTo(open, true);
            setOpen(null);
          }
        }}
      >
        <AnimatePresence>
          {open !== null && current && (
            <DialogPrimitive.Portal forceMount>
              <DialogPrimitive.Overlay asChild forceMount>
                <m.div
                  className="bg-shade/90 fixed inset-0 z-50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : duration.menu }}
                />
              </DialogPrimitive.Overlay>
              <DialogPrimitive.Content
                forceMount
                aria-describedby={undefined}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12"
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") step(1);
                  if (e.key === "ArrowLeft") step(-1);
                }}
              >
                <DialogPrimitive.Title className="sr-only">{current.alt}</DialogPrimitive.Title>
                <m.div
                  key={open}
                  initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : duration.sheet, ease: ease.mist }}
                  className="relative aspect-[3/2] max-h-[80dvh] w-full max-w-6xl overflow-hidden"
                >
                  <Image src={current.url} alt={current.alt} fill sizes="100vw" className="object-cover" />
                </m.div>
                <p className="text-on-band text-caption absolute inset-x-0 bottom-4 text-center tracking-widest">
                  {current.alt} · {open + 1}/{total}
                </p>
                <DialogPrimitive.Close
                  aria-label={labels.close}
                  className="glass text-on-photo absolute end-4 top-4 inline-flex size-11 items-center justify-center"
                >
                  <X aria-hidden className="size-5" strokeWidth={1.25} />
                </DialogPrimitive.Close>
                {total > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={labels.prev}
                      onClick={() => {
                        step(-1);
                      }}
                      className="glass text-on-photo absolute start-4 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center"
                    >
                      <ChevronLeft aria-hidden className="size-5 rtl:rotate-180" strokeWidth={1.25} />
                    </button>
                    <button
                      type="button"
                      aria-label={labels.next}
                      onClick={() => {
                        step(1);
                      }}
                      className="glass text-on-photo absolute end-4 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center"
                    >
                      <ChevronRight aria-hidden className="size-5 rtl:rotate-180" strokeWidth={1.25} />
                    </button>
                  </>
                )}
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          )}
        </AnimatePresence>
      </DialogPrimitive.Root>
    </section>
  );
}
