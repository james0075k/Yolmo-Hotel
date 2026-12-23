"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GuestStepper } from "@/components/ui/guest-stepper";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { bookingApi } from "@/lib/booking/api";
import { nightsOf, type BookState } from "@/lib/booking/url";
import { formatNPR } from "@/lib/money";
import { useBookLocale, useDateFormat } from "./booking-ui";

/**
 * Optional experiences during the stay (tea tasting, cheese tasting, walks). Lives collapsed inside the dates step;
 * choices go into the URL (`x=`) and are booked with the room in the same hold.
 */
export function ExperiencePicker({
  stay,
  extras,
  onChange,
}: {
  stay: { checkIn: string; checkOut: string; adults: number };
  extras: BookState["extras"];
  onChange: (extras: BookState["extras"]) => void;
}) {
  const t = useTranslations("book.extras");
  const locale = useBookLocale();
  const date = useDateFormat();
  const [draft, setDraft] = useState<Record<string, { slotId: string; guests: number }>>({});

  const experiences = useQuery({ queryKey: ["experiences", locale], queryFn: () => bookingApi.experiences(locale) });
  const days = nightsOf(stay.checkIn, stay.checkOut) + 1;
  const slotQueries = useQueries({
    queries: (experiences.data?.data ?? []).map((e) => ({
      queryKey: ["slots", e.slug, stay.checkIn, days],
      queryFn: () => bookingApi.slots(e.slug, stay.checkIn, days),
    })),
  });

  const chosen = new Map(extras.map((x) => [x.slotId, x.guests]));
  const list = (experiences.data?.data ?? []).flatMap((e, i) => {
    const slots = (slotQueries[i]?.data ?? []).filter((s) => s.startsAt.slice(0, 10) <= stay.checkOut);
    return slots.length > 0 || extras.some((x) => slots.some((s) => s.id === x.slotId)) ? [{ e, slots }] : [];
  });
  const loading = experiences.isPending || slotQueries.some((q) => q.isPending);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-muted measure">{t("intro")}</p>
      {loading && <Skeleton className="h-32" />}
      {!loading && list.length === 0 && <p className="text-muted">{t("none")}</p>}

      <ul className="flex flex-col gap-4">
        {list.map(({ e, slots }) => {
          const picked = slots.find((s) => chosen.has(s.id));
          const local = draft[e.slug] ?? {
            slotId: picked?.id ?? slots.find((s) => s.left > 0)?.id ?? "",
            guests: picked ? (chosen.get(picked.id) ?? 1) : Math.min(stay.adults, e.maxGuests),
          };
          const slot = slots.find((s) => s.id === local.slotId);
          const maxGuests = Math.max(
            1,
            Math.min(
              e.maxGuests,
              (slot?.left ?? 0) + (picked?.id === slot?.id ? (chosen.get(slot?.id ?? "") ?? 0) : 0),
            ),
          );
          return (
            <li key={e.slug} className="border-line bg-surface border p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-h4">{e.name}</h4>
                <p className="text-muted text-sm">{t("perPerson", { price: formatNPR(e.pricePaisa, locale) })}</p>
              </div>
              <div className="mt-4 grid items-end gap-4 sm:grid-cols-[1fr_auto_auto]">
                <Select
                  aria-label={`${e.name}: ${date.day(stay.checkIn)}`}
                  value={local.slotId}
                  onValueChange={(slotId) => {
                    setDraft({ ...draft, [e.slug]: { ...local, slotId } });
                  }}
                  options={slots.map((s) => ({
                    value: s.id,
                    label: `${date.dateTime(s.startsAt)} · ${s.left > 0 ? t("left", { n: s.left }) : t("full")}`,
                  }))}
                />
                <GuestStepper
                  className="w-56"
                  label={t("guests")}
                  value={Math.min(local.guests, maxGuests)}
                  min={1}
                  max={maxGuests}
                  onChange={(guests) => {
                    setDraft({ ...draft, [e.slug]: { ...local, guests } });
                  }}
                  incrementLabel={t("addGuest")}
                  decrementLabel={t("removeGuest")}
                />
                {picked ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      onChange(extras.filter((x) => x.slotId !== picked.id));
                    }}
                  >
                    {t("remove")}
                    <span className="sr-only"> {e.name}</span>
                  </Button>
                ) : (
                  <Button
                    variant="solid"
                    size="sm"
                    disabled={!slot || slot.left === 0}
                    onClick={() => {
                      if (!slot) return;
                      onChange([
                        ...extras.filter((x) => !slots.some((s) => s.id === x.slotId)),
                        { slotId: slot.id, guests: Math.min(local.guests, maxGuests) },
                      ]);
                    }}
                  >
                    {t("add")}
                    <span className="sr-only"> {e.name}</span>
                  </Button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
