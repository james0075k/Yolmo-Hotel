import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface MediaCardProps {
  title: string;
  caption?: string;
  image: { src: string; alt: string };
  href: string;
  /** Small badge in the top corner, e.g. "Signature" */
  badge?: ReactNode;
  /** Pass the LCP-relevant card only. */
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Large photo card: the caption sits on a dark gradient at the bottom (tracked title + arrow, short line).
 * The whole card is one link; the title is the link text. Photo zooms 1.03 on hover.
 */
export function MediaCard({
  title,
  caption,
  image,
  href,
  badge,
  priority,
  sizes = "(min-width: 1024px) 40vw, 85vw",
  className,
}: MediaCardProps) {
  return (
    <article className={cn("group bg-soft relative isolate aspect-[4/5] overflow-hidden", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        className="zoom-on-hover -z-10 object-cover"
      />
      <div aria-hidden className="from-shade/75 via-shade/15 absolute inset-0 -z-10 bg-linear-to-t to-transparent" />
      {badge && <div className="absolute start-5 top-5">{badge}</div>}
      <div className="on-photo absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 md:p-8">
        <h3 className="text-on-photo">
          <Link
            href={href}
            className="title-caps inline-flex items-center gap-3 after:absolute after:inset-0 after:content-['']"
          >
            {title}
            <ArrowRight
              aria-hidden
              className="size-4 shrink-0 transition-transform duration-(--duration-menu) ease-(--ease-mist) group-hover:translate-x-1 rtl:rotate-180"
              strokeWidth={1.25}
            />
          </Link>
        </h3>
        {caption && <p className="font-display text-on-photo/90 text-h4 font-light">{caption}</p>}
      </div>
    </article>
  );
}
