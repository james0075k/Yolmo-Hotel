"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export interface CarouselImage {
  src: string;
  alt: string;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  /** Accessible name, e.g. the room name. */
  label: string;
  /** Plain strings (they cross the server/client boundary). `photo` has {n} and {total}. */
  labels: { previous: string; next: string; photo: string };
  sizes: string;
  /** Load the first photo eagerly (LCP card only). */
  priority?: boolean;
  /** Aspect-ratio class for the frame. */
  aspect?: string;
  className?: string;
}

/**
 * Photo carousel for cards: swipe/drag, plus a "1 / 3" counter with thin chevrons on a smoked chip, bottom-right.
 * Only the first photo can be priority; the rest lazy-load. One photo → no chip, no carousel semantics.
 */
export function ImageCarousel({
  images,
  label,
  labels,
  sizes,
  priority = false,
  aspect = "aspect-[3/2]",
  className,
}: ImageCarouselProps) {
  const reduced = usePrefersReducedMotion();
  const [viewportRef, embla] = useEmblaCarousel({ loop: images.length > 1, duration: reduced ? 1 : 30 });
  const [selected, setSelected] = useState(0);
  const total = images.length;

  const sync = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    sync();
    embla.on("select", sync).on("reInit", sync);
    return () => {
      embla.off("select", sync).off("reInit", sync);
    };
  }, [embla, sync]);

  const photo = (n: number) => labels.photo.replace("{n}", String(n)).replace("{total}", String(total));

  if (total <= 1) {
    const only = images[0];
    return (
      <div className={cn("bg-soft relative overflow-hidden", aspect, className)}>
        {only && (
          <Image
            src={only.src}
            alt={only.alt}
            fill
            sizes={sizes}
            priority={priority}
            fetchPriority={priority ? "high" : "auto"}
            className="zoom-on-hover object-cover"
          />
        )}
      </div>
    );
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("bg-soft relative overflow-hidden", aspect, className)}
    >
      <div ref={viewportRef} className="h-full overflow-hidden" data-lenis-prevent>
        <ul className="flex h-full touch-pan-y">
          {images.map((img, i) => (
            <li
              key={`${img.src}-${String(i)}`}
              aria-roledescription="slide"
              aria-label={photo(i + 1)}
              aria-hidden={i !== selected || undefined}
              className="relative h-full min-w-0 shrink-0 grow-0 basis-full"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={sizes}
                priority={priority && i === 0}
                fetchPriority={priority && i === 0 ? "high" : "auto"}
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-shade/75 text-on-photo absolute end-0 bottom-0 flex items-center">
        <button
          type="button"
          aria-label={labels.previous}
          onClick={() => embla?.scrollPrev()}
          className="hover:bg-on-photo/10 inline-flex size-11 items-center justify-center transition-colors"
        >
          <ChevronLeft aria-hidden className="size-4 rtl:rotate-180" strokeWidth={1.25} />
        </button>
        <p className="text-caption min-w-10 text-center tracking-widest tabular-nums" aria-live="polite">
          <span aria-hidden>
            {selected + 1} / {total}
          </span>
          <span className="sr-only">{photo(selected + 1)}</span>
        </p>
        <button
          type="button"
          aria-label={labels.next}
          onClick={() => embla?.scrollNext()}
          className="hover:bg-on-photo/10 inline-flex size-11 items-center justify-center transition-colors"
        >
          <ChevronRight aria-hidden className="size-4 rtl:rotate-180" strokeWidth={1.25} />
        </button>
      </div>
    </section>
  );
}
