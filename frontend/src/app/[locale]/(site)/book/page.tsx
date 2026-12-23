import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { BookMessages } from "@/components/booking/book-messages";
import { BookFlow } from "@/components/booking/book-flow";
import type { BookRoom } from "@/components/booking/step-room";
import { PageHeader } from "@/components/sections/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api/server";
import { whatsappHref } from "@/lib/contact";
import { asLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "book" });
  // The flow depends on query parameters and holds personal data: never indexed.
  return pageMetadata({
    locale,
    path: "/book",
    title: t("metaTitle"),
    description: t("metaDescription"),
    noindex: true,
  });
}

export default async function BookPage({ params }: { params: LocaleParams }) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("book");
  const [settings, roomList] = await Promise.all([api.settings(), api.rooms(locale)]);
  // Step 1 lists rooms from the server (built-in photos filled in), so it never waits on a client request.
  const rooms: BookRoom[] = (roomList?.data ?? []).map((r) => ({
    slug: r.slug,
    name: r.name,
    summary: r.summary,
    sizeM2: r.sizeM2,
    maxAdults: r.maxAdults,
    maxChildren: r.maxChildren,
    bedType: r.bedType,
    fromPaisa: r.fromPaisa,
    image: r.images[0] ?? null,
  }));
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <div className="container-site pb-24">
        <BookMessages>
          {/* useSearchParams: the flow renders on the client from the URL. */}
          <Suspense fallback={<Skeleton className="h-96" />}>
            <BookFlow whatsapp={whatsappHref(settings?.hotel.whatsapp)} rooms={rooms} />
          </Suspense>
        </BookMessages>
      </div>
    </>
  );
}
