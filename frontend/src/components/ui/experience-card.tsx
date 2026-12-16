import { ArrowRight, Clock, Users } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button";
import { PriceTag } from "./price-tag";

export interface ExperienceCardProps {
  slug: string;
  title: string;
  summary: string;
  image: { src: string; alt: string };
  /** e.g. "90 minutes · daily at 7:00" */
  schedule: string;
  /** e.g. "Up to 6 guests" */
  capacity: string;
  pricePaisa: number;
  labels: { perPerson: string; book: string };
  /** Above-the-fold card: load its photo eagerly (it is usually the LCP element). */
  priority?: boolean;
  className?: string;
}

/** Experience card (tea tasting, cheese tasting, walks): photo, tracked title with arrow, thin-icon facts, price. */
export function ExperienceCard({
  slug,
  title,
  summary,
  image,
  schedule,
  capacity,
  pricePaisa,
  labels,
  priority = false,
  className,
}: ExperienceCardProps) {
  return (
    <article className={cn("group border-line bg-surface flex h-full flex-col border", className)}>
      <div className="bg-soft relative aspect-[4/3] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : "auto"}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="zoom-on-hover object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6 md:p-7">
        <h3>
          <Link href={`/experiences/${slug}`} className="title-caps text-fg inline-flex items-center gap-3">
            <span className="link-draw">{title}</span>
            <ArrowRight
              aria-hidden
              className="size-4 shrink-0 transition-transform duration-(--duration-menu) ease-(--ease-mist) group-hover:translate-x-1 rtl:rotate-180"
              strokeWidth={1.25}
            />
          </Link>
        </h3>
        <p className="text-muted text-sm">{summary}</p>
        <ul className="text-muted flex flex-col gap-3 text-sm tracking-wide">
          <li className="flex items-start gap-3.5">
            <Clock aria-hidden className="text-subtle mt-0.5 size-[18px] shrink-0" strokeWidth={1.25} />
            {schedule}
          </li>
          <li className="flex items-start gap-3.5">
            <Users aria-hidden className="text-subtle mt-0.5 size-[18px] shrink-0" strokeWidth={1.25} />
            {capacity}
          </li>
        </ul>
        <div className="border-line mt-auto flex flex-wrap items-end justify-between gap-4 border-t pt-5">
          <PriceTag amountPaisa={pricePaisa} unit={labels.perPerson} />
          <Link href={`/experiences/${slug}#book`} className={buttonVariants({ variant: "secondary", size: "sm" })}>
            {labels.book}
          </Link>
        </div>
      </div>
    </article>
  );
}
