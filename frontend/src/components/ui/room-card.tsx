import { ArrowRight, BedDouble, Ruler, Users } from "lucide-react";
import type { AmenityKey } from "@/components/icons/amenities";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button";
import { ImageCarousel } from "./image-carousel";
import { PriceTag } from "./price-tag";

export interface RoomCardProps {
  slug: string;
  name: string;
  summary: string;
  image: { src: string; alt: string };
  /** All photos for the card carousel. Falls back to `image`. */
  images?: { src: string; alt: string }[];
  facts: { size: string; guests: string; bed: string };
  /** Kept for API compatibility; amenities are listed on the room page, not the card. */
  amenities: { key: AmenityKey; label: string }[];
  fromPaisa: number;
  /** The district the room is named after, in Devanagari (decorative). */
  script?: string;
  labels: {
    from: string;
    perNight: string;
    priceNote: string;
    view: string;
    checkRates: string;
    /** Carousel strings; `photo` has {n} and {total}. Without them the card shows one photo. */
    carousel?: { previous: string; next: string; photo: string };
  };
  /** Above-the-fold card: load its photo eagerly (it is usually the LCP element). */
  priority?: boolean;
  className?: string;
}

/**
 * Accommodation card (editorial): photo carousel with a "1 / 3" counter, the room name in tracked capitals with an
 * arrow, a thin-icon spec list (bed, size, occupancy), then the from-price and one action. Hairline frame.
 */
export function RoomCard({
  slug,
  name,
  summary,
  image,
  images,
  facts,
  fromPaisa,
  script,
  labels,
  priority = false,
  className,
}: RoomCardProps) {
  const photos = images && images.length > 0 ? images : [image];
  const specs = [
    { icon: BedDouble, text: facts.bed },
    { icon: Ruler, text: facts.size },
    { icon: Users, text: facts.guests },
  ];

  return (
    <article className={cn("group border-line bg-surface flex h-full flex-col border", className)}>
      <ImageCarousel
        images={labels.carousel ? photos : photos.slice(0, 1)}
        label={name}
        labels={labels.carousel ?? { previous: "", next: "", photo: "" }}
        sizes="(min-width: 768px) 50vw, 100vw"
        priority={priority}
        aspect="aspect-[3/2]"
      />
      <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
        <h3 className="flex items-baseline justify-between gap-4">
          <Link href={`/rooms/${slug}`} className="title-caps text-fg inline-flex items-center gap-3">
            <span className="link-draw">{name}</span>
            <ArrowRight
              aria-hidden
              className="size-4 shrink-0 transition-transform duration-(--duration-menu) ease-(--ease-mist) group-hover:translate-x-1 rtl:rotate-180"
              strokeWidth={1.25}
            />
          </Link>
          {script && (
            <span aria-hidden className="font-nepali text-subtle shrink-0 text-lg leading-none">
              {script}
            </span>
          )}
        </h3>
        <ul className="text-muted flex flex-col gap-3.5 text-sm tracking-wide">
          {specs.map(({ icon: Icon, text }, i) => (
            <li key={i} className="flex items-start gap-3.5">
              <Icon aria-hidden className="text-subtle mt-0.5 size-[18px] shrink-0" strokeWidth={1.25} />
              {text}
            </li>
          ))}
        </ul>
        {summary && <p className="text-subtle line-clamp-2 text-sm">{summary}</p>}
        <div className="border-line mt-auto flex flex-wrap items-end justify-between gap-4 border-t pt-6">
          <PriceTag amountPaisa={fromPaisa} prefix={labels.from} unit={labels.perNight} note={labels.priceNote} />
          <Link href={`/book?room=${slug}`} className={buttonVariants({ variant: "secondary", size: "sm" })}>
            {labels.checkRates}
          </Link>
        </div>
      </div>
    </article>
  );
}
