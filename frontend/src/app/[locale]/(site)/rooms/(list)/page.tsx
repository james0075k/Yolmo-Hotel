import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DataUnavailable, EmptyState } from "@/components/sections/data-unavailable";
import { roomCards } from "@/components/sections/grids";
import { PageHeader } from "@/components/sections/page-header";
import { RoomsFilter } from "@/components/sections/rooms-filter";
import { ScrollRegion } from "@/components/ui/scroll-region";
import { Link } from "@/i18n/navigation";
import { api } from "@/lib/api/server";
import { asLocale, type LocaleParams } from "@/lib/locale";
import { formatNPR } from "@/lib/money";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "rooms" });
  return pageMetadata({ locale, path: "/rooms", title: t("title"), description: t("metaDescription") });
}

export default async function RoomsPage({ params }: { params: LocaleParams }) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("rooms");
  const c = await getTranslations("common");
  const [rooms, settings] = await Promise.all([api.rooms(locale), api.settings()]);
  const list = rooms?.data ?? [];
  const cards = await roomCards(list, true);
  const views = [...new Set(list.map((r) => r.view))];

  return (
    <>
      <PageHeader
        title={t("title")}
        intro={t("intro")}
        crumbs={{ label: c("breadcrumb"), items: [{ label: c("home"), href: "/" }, { label: t("title") }] }}
      />
      <div className="container-site flex flex-col gap-24 pb-(--section-y)">
        {!rooms ? (
          <DataUnavailable whatsapp={settings?.hotel.whatsapp} />
        ) : rooms.data.length === 0 ? (
          <EmptyState>{t("empty")}</EmptyState>
        ) : (
          <>
            <section aria-labelledby="all-rooms">
              {/* h1 → h2 → card h3: no skipped heading level. */}
              <h2 id="all-rooms" className="sr-only">
                {t("listHeading")}
              </h2>
              <RoomsFilter
                items={cards.map((c, i) => ({ key: c.slug, group: list[i]?.view ?? "", node: c.node }))}
                options={[
                  { value: "all", label: t("allRooms", { n: list.length }) },
                  ...views.map((v) => ({
                    value: v,
                    label: t("viewOption", { view: v, n: list.filter((r) => r.view === v).length }),
                  })),
                ]}
                labels={{
                  current: t("currentlyViewing"),
                  filter: t("filterLabel"),
                  shown: Array.from({ length: list.length + 1 }, (_, n) => t("shown", { n })),
                }}
              />
            </section>
            {/* Comparable facts in a table: easy to scan, easy for search and AI answers to quote (AEO). */}
            <section aria-labelledby="compare">
              <h2 id="compare" className="text-h2 mb-10">
                {t("compareTitle")}
              </h2>
              <ScrollRegion label={t("compareTitle")}>
                <table className="w-full min-w-[40rem] text-start text-sm tracking-wide">
                  <thead className="text-muted border-fg border-b">
                    <tr>
                      {(["colRoom", "colSize", "colGuests", "colBed", "colView", "colFrom"] as const).map((k) => (
                        <th key={k} scope="col" className="eyebrow px-4 py-4 text-start font-medium first:ps-0">
                          {t(k)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rooms.data.map((r) => (
                      <tr key={r.slug} className="border-line hover:bg-soft h-14 border-b transition-colors">
                        <th scope="row" className="px-4 py-3 ps-0 text-start font-normal">
                          <Link href={`/rooms/${r.slug}`} className="text-fg underline-offset-4 hover:underline">
                            {r.name}
                          </Link>
                        </th>
                        <td className="px-4 py-3">{r.sizeM2} m²</td>
                        <td className="px-4 py-3">{r.maxAdults + r.maxChildren}</td>
                        <td className="px-4 py-3">{r.bedType}</td>
                        <td className="px-4 py-3">{r.view}</td>
                        <td className="px-4 py-3 tabular-nums">{formatNPR(r.fromPaisa, locale)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollRegion>
            </section>
          </>
        )}
      </div>
    </>
  );
}
