"use client";

import { BedDouble, Ruler, Users } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { Img } from "@/lib/placeholder-images";
import type { BookState } from "@/lib/booking/url";
import { formatNPR } from "@/lib/money";
import { districtOf } from "@/lib/rooms/districts";
import { ErrorNotice, useBookLocale } from "./booking-ui";

/** What step 1 needs about a room type. Built on the server from the public room list (photos filled in). */
export interface BookRoom {
  slug: string;
  name: string;
  summary: string;
  sizeM2: number;
  maxAdults: number;
  maxChildren: number;
  bedType: string;
  fromPaisa: number;
  image: Img | null;
}

/** Step 1: the guest picks a room type first, like at a front desk. Dates already chosen are kept. */
export function StepRoom({
  rooms,
  state,
  go,
  whatsapp,
}: {
  rooms: BookRoom[];
  state: BookState;
  go: (next: Partial<BookState>) => void;
  whatsapp: string | null;
}) {
  const t = useTranslations("book.room");
  const tr = useTranslations("book.rooms");
  const c = useTranslations("common");
  const locale = useBookLocale();

  return (
    <section aria-labelledby="room-title" className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h2 id="room-title" className="text-h2">
          {tr("title")}
        </h2>
        <p className="text-muted measure">{t("intro")}</p>
      </div>

      {rooms.length === 0 && <ErrorNotice whatsapp={whatsapp}>{t("empty")}</ErrorNotice>}

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rooms.map((r) => {
          const script = districtOf(r.slug)?.script;
          return (
            <li key={r.slug} className="flex">
              <article
                aria-labelledby={`pick-${r.slug}`}
                className="border-line bg-surface group flex w-full flex-col border"
              >
                <div className="bg-soft relative aspect-[3/2] overflow-hidden">
                  {r.image && (
                    <Image
                      src={r.image.url}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      className="zoom-on-hover object-cover"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 id={`pick-${r.slug}`} className="title-caps flex items-baseline justify-between gap-3">
                    <span>{r.name}</span>
                    {script && (
                      <span aria-hidden className="font-nepali text-subtle text-lg tracking-normal normal-case">
                        {script}
                      </span>
                    )}
                  </h3>
                  <p className="text-muted text-sm">{r.summary}</p>
                  <ul className="text-muted flex flex-col gap-2 text-sm">
                    <li className="flex items-center gap-2.5">
                      <BedDouble aria-hidden className="text-subtle size-4" strokeWidth={1.25} />
                      {r.bedType}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Ruler aria-hidden className="text-subtle size-4" strokeWidth={1.25} />
                      {c("sizeArea", { m2: r.sizeM2, ft: Math.round(r.sizeM2 * 10.7639) })}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Users aria-hidden className="text-subtle size-4" strokeWidth={1.25} />
                      {c("upTo", { n: r.maxAdults + r.maxChildren })}
                    </li>
                  </ul>
                  <div className="border-line mt-auto flex flex-col gap-4 border-t pt-4">
                    <p className="text-fg">{t("from", { price: formatNPR(r.fromPaisa, locale) })}</p>
                    <Button
                      className="w-full"
                      aria-describedby={`pick-${r.slug}`}
                      onClick={() => {
                        go({ ...state, room: r.slug, plan: null, extras: [], ref: null, token: null });
                      }}
                    >
                      {t("select")}
                    </Button>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
