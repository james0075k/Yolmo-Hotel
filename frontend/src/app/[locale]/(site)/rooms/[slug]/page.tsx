import { BedDouble, Ruler, Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookingBar } from "@/components/booking/booking-bar";
import { RoomMobileBar } from "@/components/booking/room-mobile-bar";
import { amenityIcons, isAmenityKey } from "@/components/icons/amenities";
import { JsonLd } from "@/components/seo/json-ld";
import { RoomGrid } from "@/components/sections/grids";
import { PageHeader } from "@/components/sections/page-header";
import { RoomGallery } from "@/components/sections/room-gallery";
import { PriceTag } from "@/components/ui/price-tag";
import { api } from "@/lib/api/server";
import { asLocale } from "@/lib/locale";
import { placeholder } from "@/lib/placeholder-images";
import { formatNPR } from "@/lib/money";
import { metaText, pageMetadata } from "@/lib/seo/metadata";
import { hotelRoomSchema } from "@/lib/seo/schema";

type Params = Promise<{ locale: string; slug: string }>;

// Room pages render on first request and are cached (ISR); new rooms appear without a rebuild.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const room = await api.room(slug, locale);
  if (!room) return {};
  const img = room.images[0];
  const t = await getTranslations({ locale, namespace: "room" });
  const fallback = t("metaFallback", {
    name: room.name,
    size: room.sizeM2,
    guests: room.maxAdults + room.maxChildren,
    price: formatNPR(room.fromPaisa, locale),
  });
  return pageMetadata({
    locale,
    path: `/rooms/${slug}`,
    title: `${room.name} · Ilam`,
    description: metaText(room.summary, fallback),
    ...(img ? { image: { url: img.url, alt: img.alt, width: img.width, height: img.height } } : {}),
  });
}

export default async function RoomPage({ params }: { params: Params }) {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  setRequestLocale(locale);
  const [room, rooms, settings] = await Promise.all([api.room(slug, locale), api.rooms(locale), api.settings()]);
  if (!room) notFound();
  const t = await getTranslations("room");
  const c = await getTranslations("common");
  const r = await getTranslations("rooms");
  const am = await getTranslations("amenities");
  const ui = await getTranslations("ui");

  const images = room.images.length > 0 ? room.images : [placeholder("suite", room.name)];
  const others = (rooms?.data ?? []).filter((x) => x.slug !== room.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={[hotelRoomSchema(room, locale)]} />
      <PageHeader
        title={room.name}
        intro={room.summary}
        crumbs={{
          label: c("breadcrumb"),
          items: [{ label: c("home"), href: "/" }, { label: r("title"), href: "/rooms" }, { label: room.name }],
        }}
      >
        <PriceTag
          className="mt-8"
          size="lg"
          amountPaisa={room.fromPaisa}
          prefix={c("from")}
          unit={c("perNight")}
          note={ui("priceNote")}
        />
      </PageHeader>

      <div className="container-site flex flex-col gap-20 pb-(--section-y) md:gap-24">
        <RoomGallery
          images={images}
          labels={{
            gallery: t("gallery", { name: room.name }),
            open: t.raw("openPhoto") as string,
            close: t("closePhoto"),
            prev: t("prevPhoto"),
            next: t("nextPhoto"),
          }}
        />

        <div className="grid gap-16 lg:grid-cols-[1fr_24rem] lg:gap-20">
          <div className="flex flex-col gap-10">
            {room.description && (
              <p className="text-lead text-muted measure-editorial font-light">{room.description}</p>
            )}
            <section aria-labelledby="in-room" className="border-line border-t pt-10">
              <h2 id="in-room" className="text-h3">
                {t("inRoom")}
              </h2>
              <ul className="text-muted mt-8 grid gap-x-8 gap-y-5 text-sm tracking-wide sm:grid-cols-2 xl:grid-cols-3">
                {[
                  { icon: BedDouble, text: room.bedType },
                  {
                    icon: Ruler,
                    text: c("sizeArea", { m2: room.sizeM2, ft: Math.round(room.sizeM2 * 10.7639) }),
                  },
                  { icon: Users, text: c("upTo", { n: room.maxAdults + room.maxChildren }) },
                  ...room.amenities.filter(isAmenityKey).map((k) => ({ icon: amenityIcons[k], text: am(k) })),
                ].map(({ icon: Icon, text }, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <Icon aria-hidden className="text-subtle mt-0.5 size-[18px] shrink-0" strokeWidth={1.25} />
                    {text}
                  </li>
                ))}
              </ul>
            </section>
            {settings && (
              <section aria-labelledby="good-to-know" className="border-line border-t pt-10">
                <h2 id="good-to-know" className="text-h3">
                  {t("goodToKnow")}
                </h2>
                <ul className="text-muted divide-line mt-6 flex flex-col divide-y text-sm">
                  <li className="py-4">{t("checkIn", { time: settings.hotel.checkInTime })}</li>
                  <li className="py-4">{t("checkOut", { time: settings.hotel.checkOutTime })}</li>
                  <li className="py-4">
                    {t("taxes", { vat: settings.tax.vatPercent, service: settings.tax.serviceChargePercent })}
                  </li>
                </ul>
              </section>
            )}
          </div>
          <aside
            aria-labelledby="book-room"
            className="border-line bg-surface border p-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start lg:p-8"
          >
            <h2 id="book-room" className="eyebrow text-muted">
              {t("ctaTitle")}
            </h2>
            <PriceTag
              className="mt-4"
              size="lg"
              amountPaisa={room.fromPaisa}
              prefix={c("from")}
              unit={c("perNight")}
              note={ui("priceNote")}
            />
            <p className="text-muted mt-4 mb-6 text-sm">{t("ctaBody")}</p>
            <BookingBar layout="stacked" />
          </aside>
        </div>

        {others.length > 0 && (
          <section aria-labelledby="other-rooms">
            <h2 id="other-rooms" className="text-h2 mb-12">
              {t("otherRooms")}
            </h2>
            <RoomGrid rooms={others} />
          </section>
        )}
      </div>
      <RoomMobileBar
        slug={room.slug}
        fromPaisa={room.fromPaisa}
        labels={{ from: c("from"), perNight: c("perNight"), checkRates: c("checkRates") }}
      />
    </>
  );
}
