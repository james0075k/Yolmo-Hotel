import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { isAmenityKey } from "@/components/icons/amenities";
import { ExperienceCard } from "@/components/ui/experience-card";
import { ReviewCard } from "@/components/ui/review-card";
import { RoomCard } from "@/components/ui/room-card";
import type { Schemas } from "@/lib/api/server";
import { categoryPlaceholder, firstImage } from "@/lib/placeholder-images";
import { districtOf } from "@/lib/rooms/districts";
import { cn } from "@/lib/utils";

const scriptOf = (slug: string) => {
  const d = districtOf(slug);
  return d ? { script: d.script } : {};
};

/** Room types → RoomCard elements (server: all copy from messages, data from the API). Used by RoomGrid and the
 * filterable rooms list. `eager`: the first photo is the LCP image, don't lazy-load it. */
export async function roomCards(
  rooms: Schemas["RoomType"][],
  eager = false,
): Promise<{ slug: string; node: ReactNode }[]> {
  const t = await getTranslations();
  return rooms.map((r, i) => ({
    slug: r.slug,
    node: (
      <RoomCard
        slug={r.slug}
        name={r.name}
        summary={r.summary}
        image={(({ url, alt }) => ({ src: url, alt }))(firstImage(r.images, "suite", r.name))}
        images={r.images.map(({ url, alt }) => ({ src: url, alt }))}
        facts={{
          size: t("common.sizeArea", { m2: r.sizeM2, ft: Math.round(r.sizeM2 * 10.7639) }),
          guests: t("common.upTo", { n: r.maxAdults + r.maxChildren }),
          bed: r.bedType,
        }}
        amenities={r.amenities.filter(isAmenityKey).map((key) => ({ key, label: t(`amenities.${key}`) }))}
        fromPaisa={r.fromPaisa}
        {...scriptOf(r.slug)}
        priority={eager && i === 0}
        labels={{
          from: t("common.from"),
          perNight: t("common.perNight"),
          priceNote: t("ui.priceNote"),
          view: t("rooms.view"),
          checkRates: t("common.checkRates"),
          carousel: { previous: t("ui.previousPhoto"), next: t("ui.nextPhoto"), photo: t.raw("ui.photo") as string },
        }}
      />
    ),
  }));
}

/** Room grid: two columns (or three from 1024px), one column on phones. */
export async function RoomGrid({
  rooms,
  eager = false,
  columns = 2,
}: {
  rooms: Schemas["RoomType"][];
  eager?: boolean;
  columns?: 2 | 3;
}) {
  const cards = await roomCards(rooms, eager);
  return (
    <ul className={cn("grid gap-8 md:grid-cols-2 lg:gap-10", columns === 3 && "lg:grid-cols-3 lg:gap-8")}>
      {cards.map((c) => (
        <li key={c.slug} className="min-w-0">
          {c.node}
        </li>
      ))}
    </ul>
  );
}

export async function ExperienceGrid({
  experiences,
  eager = false,
}: {
  experiences: Schemas["Experience"][];
  eager?: boolean;
}) {
  const t = await getTranslations();
  return (
    <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {experiences.map((e, i) => {
        const img = firstImage(e.images, categoryPlaceholder(e.category), e.name);
        const hours =
          e.durationMin % 60 === 0
            ? t("common.hours", { n: e.durationMin / 60 })
            : t("common.minutes", { n: e.durationMin });
        return (
          <li key={e.slug} className="min-w-0">
            <ExperienceCard
              slug={e.slug}
              title={e.name}
              summary={e.summary}
              image={{ src: img.url, alt: img.alt }}
              schedule={`${hours} · ${e.isHotelRun ? t("common.hotelRun") : t("common.partner")}`}
              capacity={t("common.upTo", { n: e.maxGuests })}
              pricePaisa={e.pricePaisa}
              priority={eager && i === 0}
              labels={{ perPerson: t("common.perPerson"), book: t("experiences.enquire") }}
            />
          </li>
        );
      })}
    </ul>
  );
}

export async function ReviewGrid({ reviews }: { reviews: Schemas["Review"][] }) {
  const t = await getTranslations("ui");
  return (
    <ul className="grid gap-10 md:grid-cols-3 md:gap-12">
      {reviews.map((r) => (
        <li key={r.id} className="min-w-0">
          <ReviewCard
            quote={r.body}
            author={r.author}
            {...(r.country ? { country: r.country } : {})}
            rating={r.rating}
            ratingLabel={t("ratingLabel", { value: r.rating })}
          />
        </li>
      ))}
    </ul>
  );
}
