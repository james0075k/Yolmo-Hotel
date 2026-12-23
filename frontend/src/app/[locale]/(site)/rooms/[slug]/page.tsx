import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookingBar } from "@/components/booking/booking-bar";
import { RoomMobileBar } from "@/components/booking/room-mobile-bar";
import { amenityIcons, groupAmenities } from "@/components/icons/amenities";
import { JsonLd } from "@/components/seo/json-ld";
import { RoomGrid } from "@/components/sections/grids";
import { RoomGallery } from "@/components/sections/room-gallery";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import { PriceTag } from "@/components/ui/price-tag";
import { Link } from "@/i18n/navigation";
import { api, type Schemas } from "@/lib/api/server";
import { asLocale } from "@/lib/locale";
import { formatNPR } from "@/lib/money";
import { placeholder, type Img } from "@/lib/placeholder-images";
import { parseRoomDescription } from "@/lib/rooms/description";
import { districtOf } from "@/lib/rooms/districts";
import { breadcrumbSchema, hotelRoomSchema } from "@/lib/seo/schema";
import { metaText, pageMetadata } from "@/lib/seo/metadata";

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

/** The next step up: the cheapest room that costs more and is at least as large. */
function upgradeFor(room: Schemas["RoomType"], all: Schemas["RoomType"][]) {
  return (
    all
      .filter((r) => r.slug !== room.slug && r.fromPaisa > room.fromPaisa && r.sizeM2 >= room.sizeM2)
      .sort((a, b) => a.fromPaisa - b.fromPaisa)[0] ?? null
  );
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

  const district = districtOf(room.slug);
  const story = parseRoomDescription(room.description);
  const groups = groupAmenities(room.amenities);
  const all = rooms?.data ?? [];
  const upgrade = upgradeFor(room, all);
  const others = all.filter((x) => x.slug !== room.slug && x.slug !== upgrade?.slug).slice(0, 3);

  // Until staff upload photos, show the room placeholder plus two photos of the surroundings (marked on /styleguide).
  const images: Img[] =
    room.images.length > 0
      ? room.images
      : [
          placeholder("suite", t("photoAltRoom", { name: room.name })),
          placeholder("terraces", t("photoAltView")),
          placeholder("tea", t("photoAltTea")),
        ];
  const upgradeImage = upgrade ? (upgrade.images[0] ?? placeholder("suite", upgrade.name)) : null;

  const facts = [
    { label: t("facts.size"), value: c("sizeArea", { m2: room.sizeM2, ft: Math.round(room.sizeM2 * 10.7639) }) },
    { label: t("facts.guests"), value: t("guestsValue", { adults: room.maxAdults, children: room.maxChildren }) },
    { label: t("facts.bed"), value: room.bedType },
    { label: t("facts.view"), value: room.view },
  ];
  const crumbs = [{ label: c("home"), href: "/" }, { label: r("title"), href: "/rooms" }, { label: room.name }];

  return (
    <>
      <JsonLd
        data={[
          hotelRoomSchema(room, locale),
          breadcrumbSchema(
            crumbs.map((x) => ({ name: x.label, ...(x.href ? { path: x.href } : {}) })),
            locale,
          ),
        ]}
      />

      {/* ── Hero: name, district, the facts a guest compares, price and one action ── */}
      <header className="container-site pt-10 md:pt-16">
        <Breadcrumbs label={c("breadcrumb")} items={crumbs} />
        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div className="max-w-3xl">
            {district && (
              <p className="eyebrow text-muted">
                {t("namedAfter", {
                  district: room.name.split(" ")[0] ?? "",
                  province: t(`province.${district.province}`),
                })}
              </p>
            )}
            <h1 className="text-display mt-5 font-light">{room.name}</h1>
            {room.summary && <p className="text-lead text-muted measure mt-6 font-light">{room.summary}</p>}
          </div>
          <div className="flex flex-col gap-5 lg:items-end lg:text-end">
            <PriceTag amountPaisa={room.fromPaisa} size="lg" prefix={c("from")} unit={c("perNight")} />
            <a href="#book-room" className={buttonVariants({ variant: "primary" })}>
              {t("bookCta")}
            </a>
          </div>
        </div>

        <dl className="border-fg mt-12 grid grid-cols-2 border-t md:mt-16 md:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={
                "border-line flex flex-col gap-2 border-b py-5 pe-4 md:border-b-0 md:py-7 " +
                (i > 0 ? "md:border-s md:ps-6" : "") +
                (i % 2 === 1 ? " border-s ps-4 md:ps-6" : "")
              }
            >
              <dt className="eyebrow text-muted">{f.label}</dt>
              <dd className="text-fg tracking-wide">{f.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* District name in Devanagari: drawn in, then the photos slide over its lower edge. */}
      {district && (
        <div aria-hidden className="container-site pointer-events-none mt-10 overflow-hidden md:mt-14">
          <p className="scroll-lift -mb-[0.32em] pe-1 text-end">
            <span
              className="district-script ink-wipe inline-block"
              // Fit the word to the column: about 0.8em per code unit of Devanagari, capped at 15rem.
              style={{ fontSize: `min(15rem, ${(84 / (district.script.length * 0.8)).toFixed(2)}vw)` }}
            >
              {district.script}
            </span>
          </p>
        </div>
      )}

      <div className="container-site relative z-10 mt-0 flex flex-col gap-20 pb-(--section-y) md:gap-28">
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

        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-24">
          <div className="flex min-w-0 flex-col gap-16 md:gap-20">
            {story.story && (
              <section aria-labelledby="story" className="measure-editorial">
                <h2 id="story" className="text-h2 font-light">
                  {t("story")}
                </h2>
                <p className="text-lead mt-8 font-light">{story.story}</p>
              </section>
            )}

            {(story.dressed.length > 0 || story.details.length > 0) && (
              <section aria-labelledby="dressed" className="border-line border-t pt-12">
                <h2 id="dressed" className="text-h3">
                  {t("dressed")}
                </h2>
                <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-14">
                  <div className="text-muted flex flex-col gap-4">
                    {story.dressed.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  {story.details.length > 0 && (
                    <div>
                      <h3 className="eyebrow text-muted">{t("detailsLabel")}</h3>
                      <ul className="divide-line border-line mt-4 flex flex-col divide-y border-y">
                        {story.details.map((d) => (
                          <li key={d} className="flex gap-4 py-4 text-sm tracking-wide">
                            <span aria-hidden className="bg-fg mt-2.5 h-px w-4 shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            <section aria-labelledby="in-room" className="border-line border-t pt-12">
              <h2 id="in-room" className="text-h3">
                {t("inRoom")}
              </h2>
              <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {groups.map(({ group, keys }) => (
                  <div key={group}>
                    <h3 className="eyebrow text-muted border-line border-b pb-3">{t(`groups.${group}`)}</h3>
                    <ul className="mt-5 flex flex-col gap-4 text-sm tracking-wide">
                      {keys.map((k) => {
                        const Icon = amenityIcons[k];
                        return (
                          <li key={k} className="flex items-start gap-3.5">
                            <Icon aria-hidden className="text-subtle mt-0.5 size-[18px] shrink-0" strokeWidth={1.25} />
                            {am(k)}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="good-to-know" className="border-line border-t pt-12">
              <h2 id="good-to-know" className="text-h3">
                {t("goodToKnow")}
              </h2>
              <ul className="text-muted divide-line mt-6 flex flex-col divide-y text-sm">
                <li className="py-4">{t("occupancy", { adults: room.maxAdults, children: room.maxChildren })}</li>
                {settings && (
                  <>
                    <li className="py-4">{t("checkIn", { time: settings.hotel.checkInTime })}</li>
                    <li className="py-4">{t("checkOut", { time: settings.hotel.checkOutTime })}</li>
                    <li className="py-4">
                      {t("taxes", { vat: settings.tax.vatPercent, service: settings.tax.serviceChargePercent })}
                    </li>
                  </>
                )}
                <li className="py-4">{t("breakfastNote")}</li>
              </ul>
            </section>
          </div>

          <aside
            id="book-room"
            aria-labelledby="book-room-title"
            className="border-line bg-surface scroll-mt-[calc(var(--header-h)+2rem)] border p-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start lg:p-8"
          >
            <h2 id="book-room-title" className="eyebrow text-muted">
              {t("ctaTitle")}
            </h2>
            <p className="title-caps mt-4">{room.name}</p>
            <PriceTag
              className="mt-3"
              size="lg"
              amountPaisa={room.fromPaisa}
              prefix={c("from")}
              unit={c("perNight")}
              note={ui("priceNote")}
            />
            <p className="text-muted mt-4 mb-6 text-sm">{t("ctaBody")}</p>
            <BookingBar layout="stacked" room={room.slug} />
          </aside>
        </div>

        {upgrade && upgradeImage && (
          <section aria-labelledby="upgrade" className="bg-soft -mx-5 md:mx-0">
            <div className="grid md:grid-cols-2">
              <Link
                href={`/rooms/${upgrade.slug}`}
                tabIndex={-1}
                aria-hidden
                className="group relative block aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[26rem]"
              >
                <Image
                  src={upgradeImage.url}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="zoom-on-hover object-cover"
                />
              </Link>
              <div className="flex flex-col justify-center gap-6 p-8 md:p-14">
                <h2 id="upgrade" className="eyebrow text-muted">
                  {t("upgradeTitle")}
                </h2>
                <p className="text-h2 font-display font-light">{upgrade.name}</p>
                {upgrade.summary && <p className="text-muted measure">{upgrade.summary}</p>}
                <p className="text-fg text-sm tracking-wide">
                  {t("upgradeBody", {
                    size: upgrade.sizeM2,
                    guests: upgrade.maxAdults + upgrade.maxChildren,
                    price: formatNPR(upgrade.fromPaisa, locale),
                  })}
                </p>
                <Link
                  href={`/rooms/${upgrade.slug}`}
                  className="title-caps group text-fg inline-flex items-center gap-3 self-start"
                >
                  <span className="link-draw">{t("upgradeLink", { name: upgrade.name })}</span>
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-(--duration-menu) ease-(--ease-mist) group-hover:translate-x-1 rtl:rotate-180"
                    strokeWidth={1.25}
                  />
                </Link>
              </div>
            </div>
          </section>
        )}

        {others.length > 0 && (
          <section aria-labelledby="other-rooms">
            <h2 id="other-rooms" className="text-h2 mb-12 font-light">
              {t("otherRooms")}
            </h2>
            <RoomGrid rooms={others} columns={3} />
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
