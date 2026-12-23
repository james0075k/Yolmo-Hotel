"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { Check, ChevronDown, Coffee, Moon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { Field } from "@/components/ui/field";
import { GuestStepper } from "@/components/ui/guest-stepper";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { bookingApi, BookingApiError, type RoomOffer } from "@/lib/booking/api";
import { useBookingCart } from "@/lib/booking/store";
import { fromIsoDay, isoDay, nightsOf, selectionSignature, type BookState } from "@/lib/booking/url";
import { formatNPR } from "@/lib/money";
import { cn } from "@/lib/utils";
import { ErrorNotice, useBookLocale, useDateFormat, useErrorMessage } from "./booking-ui";
import { ExperiencePicker } from "./experience-picker";
import type { BookRoom } from "./step-room";

type Go = (next: Partial<BookState>, opts?: { replace?: boolean }) => void;

/**
 * Step 2: dates of stay, number of nights, number of guests, then the live price for the chosen room, a rate,
 * a promo code and optional experiences. "Continue" places the 15-minute hold and moves to details + payment.
 */
export function StepStay({
  room,
  state,
  go,
  whatsapp,
}: {
  room: BookRoom | undefined;
  state: BookState & { room: string };
  go: Go;
  whatsapp: string | null;
}) {
  const t = useTranslations("book.stay");
  const tb = useTranslations("book");
  const ui = useTranslations("ui");
  const [range, setRange] = useState<DateRange | undefined>(
    state.checkIn && state.checkOut ? { from: fromIsoDay(state.checkIn), to: fromIsoDay(state.checkOut) } : undefined,
  );
  const nights = state.checkIn && state.checkOut ? nightsOf(state.checkIn, state.checkOut) : 0;
  // Any change to the stay starts the price over: the old rate and experiences may not apply.
  const update = (next: Partial<BookState>) => {
    go({ ...state, plan: null, ref: null, token: null, ...next }, { replace: true });
  };

  return (
    <section aria-labelledby="stay-title" className="flex flex-col gap-10">
      <div className="border-line bg-surface flex flex-wrap items-center gap-x-4 gap-y-2 border p-3 pe-5 sm:gap-x-6">
        <div className="bg-soft relative aspect-[3/2] w-24 shrink-0 overflow-hidden sm:w-32">
          {room?.image && <Image src={room.image.url} alt="" fill sizes="128px" className="object-cover" />}
        </div>
        {/* Grows to fill the line; on narrow phones "Change room" wraps below instead of cutting the name off. */}
        <div className="flex min-w-0 flex-[1_1_10rem] flex-col gap-1">
          <span className="eyebrow text-muted">{t("yourRoom")}</span>
          <span className="title-caps break-words">{room?.name ?? state.room}</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            go({ ...state, room: null, plan: null, extras: [], ref: null, token: null });
          }}
        >
          {t("changeRoom")}
        </Button>
      </div>

      <div className="flex flex-col gap-6">
        <h2 id="stay-title" className="text-h2">
          {tb("searchTitle")}
        </h2>

        <div className="border-line bg-surface grid border md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="border-line border-b md:border-e md:border-b-0">
            <span className="sr-only">{t("datesTitle")}</span>
            <DateRangePicker
              variant="split"
              value={range}
              onChange={(r) => {
                setRange(r);
                if (r?.from && r.to) update({ checkIn: isoDay(r.from), checkOut: isoDay(r.to) });
              }}
              labels={{
                placeholder: ui("dates.placeholder"),
                nights: (n) => ui("dates.nights", { n }),
                showBs: ui("dates.showBs"),
                previousMonth: ui("dates.previousMonth"),
                nextMonth: ui("dates.nextMonth"),
                done: ui("dates.done"),
                checkIn: ui("dates.checkIn"),
                checkOut: ui("dates.checkOut"),
              }}
            />
          </div>
          <div className="flex flex-col justify-center gap-2 px-5 py-4 md:px-6">
            <span className="eyebrow text-muted">{t("nightsLabel")}</span>
            <span aria-live="polite" className="flex items-center gap-2.5">
              <Moon aria-hidden className="text-subtle size-[18px] shrink-0" strokeWidth={1.25} />
              <span className={cn(nights === 0 && "text-subtle")}>
                {nights > 0 ? tb("nights", { n: nights }) : t("nightsEmpty")}
              </span>
            </span>
          </div>
        </div>

        <fieldset className="border-line bg-surface grid gap-6 border p-5 sm:grid-cols-3 md:p-6">
          <legend className="sr-only">{t("guestsTitle")}</legend>
          <GuestStepper
            label={ui("guests.adults")}
            hint={ui("guests.adultsHint")}
            value={state.adults}
            min={1}
            max={8}
            onChange={(adults) => {
              update({ adults });
            }}
            incrementLabel={ui("guests.addAdult")}
            decrementLabel={ui("guests.removeAdult")}
          />
          <GuestStepper
            label={ui("guests.children")}
            hint={ui("guests.childrenHint")}
            value={state.children}
            max={6}
            onChange={(children) => {
              update({ children });
            }}
            incrementLabel={ui("guests.addChild")}
            decrementLabel={ui("guests.removeChild")}
          />
          <GuestStepper
            label={tb("roomsCount")}
            value={state.rooms}
            min={1}
            max={4}
            onChange={(rooms) => {
              update({ rooms });
            }}
            incrementLabel={`+ ${tb("roomsCount")}`}
            decrementLabel={`− ${tb("roomsCount")}`}
          />
        </fieldset>
      </div>

      {state.checkIn && state.checkOut ? (
        <Price
          // A new stay is a new price: remount so drafts (promo input, open experiences) start clean.
          key={`${state.checkIn}|${state.checkOut}|${String(state.adults)}|${String(state.children)}|${String(state.rooms)}`}
          state={{ ...state, checkIn: state.checkIn, checkOut: state.checkOut }}
          roomName={room?.name}
          go={go}
          whatsapp={whatsapp}
        />
      ) : (
        <p className="border-line text-muted border-t pt-8">{t("pickDates")}</p>
      )}
    </section>
  );
}

type Stay = BookState & { room: string; checkIn: string; checkOut: string };

function Price({
  state,
  roomName,
  go,
  whatsapp,
}: {
  state: Stay;
  roomName: string | undefined;
  go: Go;
  whatsapp: string | null;
}) {
  const t = useTranslations("book.stay");
  const tr = useTranslations("book.rooms");
  const tx = useTranslations("book.extras");
  const tb = useTranslations("book");
  const b = useTranslations("booking");
  const ui = useTranslations("ui");
  const locale = useBookLocale();
  const date = useDateFormat();
  const errorMessage = useErrorMessage();
  const cart = useBookingCart();
  const [promoInput, setPromoInput] = useState(state.promo ?? "");
  // Open by default only when experiences are already chosen (e.g. back from details); then the guest decides.
  const [extrasOpen, setExtrasOpen] = useState(state.extras.length > 0);

  const q = useQuery({
    queryKey: [
      "availability",
      state.checkIn,
      state.checkOut,
      state.adults,
      state.children,
      state.rooms,
      state.promo,
      locale,
    ],
    queryFn: () =>
      bookingApi.availability({
        checkIn: state.checkIn,
        checkOut: state.checkOut,
        adults: state.adults,
        children: state.children,
        rooms: state.rooms,
        ...(state.promo ? { promo: state.promo } : {}),
        locale,
      }),
  });

  const bookable = (o: RoomOffer) => o.fits && o.roomsLeft >= state.rooms;
  const offer = q.data?.offers.find((o) => o.roomType.slug === state.room);
  const name = offer?.roomType.name ?? roomName ?? state.room;
  const plans = offer?.plans.filter((p) => p.unavailableReason === null) ?? [];
  const plan = plans.find((p) => p.code === state.plan) ?? plans[0];
  const ready = offer !== undefined && bookable(offer) && plan !== undefined;
  const others = (q.data?.offers ?? []).filter(
    (o) => o.roomType.slug !== state.room && bookable(o) && o.plans.some((p) => p.unavailableReason === null),
  );

  const hold = useMutation({
    mutationFn: async (planCode: string) => {
      const selection = { ...state, plan: planCode };
      const key = cart.holdKeyFor(selectionSignature(selection));
      const v = await bookingApi.hold(
        {
          stay: {
            checkIn: state.checkIn,
            checkOut: state.checkOut,
            adults: state.adults,
            children: state.children,
            rooms: state.rooms,
            roomType: state.room,
            ratePlan: planCode,
          },
          experiences: state.extras,
          ...(state.promo ? { promo: state.promo } : {}),
          locale,
        },
        key,
      );
      return { v, planCode };
    },
    onSuccess: ({ v, planCode }) => {
      // Changing the selection replaces the hold: give the old one back so the room isn't blocked for 15 minutes.
      const previous = cart.activeHold;
      if (previous && previous.ref !== v.ref)
        void bookingApi.cancel(previous.ref, previous.token).catch(() => undefined);
      cart.setActiveHold({ ref: v.ref, token: v.token });
      go({ ...state, plan: planCode, ref: v.ref, token: v.token });
    },
  });
  const holdError = hold.error instanceof BookingApiError ? hold.error.failure : null;

  return (
    <div className="border-line flex flex-col gap-6 border-t pt-10">
      <h2 className="text-h2">{t("priceTitle")}</h2>

      {q.isPending && (
        <div aria-busy="true">
          <p className="sr-only">{t("checking")}</p>
          <Skeleton className="h-40" />
        </div>
      )}

      {q.isError && (
        <ErrorNotice
          whatsapp={whatsapp}
          action={
            <Button variant="secondary" size="sm" onClick={() => void q.refetch()}>
              {ui("retry")}
            </Button>
          }
        >
          {errorMessage(q.error)}
        </ErrorNotice>
      )}

      {q.data && !ready && (
        <div className="flex flex-col gap-4">
          <ErrorNotice whatsapp={whatsapp}>
            {offer && !offer.fits
              ? t("tooMany", {
                  room: name,
                  rooms: state.rooms,
                  guests: b("guestsSummary", { adults: state.adults, children: state.children }),
                })
              : t("unavailable", { room: name })}
          </ErrorNotice>
          {others.length > 0 && (
            <div className="flex flex-col gap-3">
              <p className="eyebrow text-muted">{t("alternatives")}</p>
              <ul className="flex flex-col gap-3">
                {others.map((o) => {
                  const cheapest = Math.min(
                    ...o.plans.filter((p) => p.unavailableReason === null).map((p) => p.price.totalPaisa),
                  );
                  return (
                    <li
                      key={o.roomType.slug}
                      className="border-line bg-surface flex flex-wrap items-center justify-between gap-4 border p-4"
                    >
                      <span className="title-caps">{o.roomType.name}</span>
                      <span className="flex items-center gap-4">
                        <span className="text-muted tabular-nums">{formatNPR(cheapest, locale)}</span>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            go(
                              { ...state, room: o.roomType.slug, plan: null, extras: [], ref: null, token: null },
                              { replace: true },
                            );
                          }}
                        >
                          {t("switchTo", { room: o.roomType.name })}
                        </Button>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}

      {q.data && ready && (
        <fieldset className="flex flex-col gap-3">
          <legend className="sr-only">{t("rateLegend")}</legend>
          {plans.map((p) => (
            <label
              key={p.code}
              className={cn(
                "border-line bg-surface grid cursor-pointer gap-x-4 gap-y-3 border p-5 sm:items-center",
                plans.length > 1
                  ? "grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto]"
                  : "grid-cols-1 sm:grid-cols-[1fr_auto]",
                "has-[:checked]:border-fg has-[:focus-visible]:outline-fg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
              )}
            >
              <input
                type="radio"
                name="plan"
                value={p.code}
                checked={p.code === plan.code}
                onChange={() => {
                  go({ ...state, plan: p.code, ref: null, token: null }, { replace: true });
                }}
                className={cn("accent-fg size-4 self-start sm:self-center", plans.length === 1 && "sr-only")}
              />
              <span className="text-fg flex flex-col gap-1.5">
                {p.name}
                <span className="text-muted flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Coffee aria-hidden className="size-4" strokeWidth={1.25} />
                    {p.breakfastIncluded ? tr("breakfast") : tr("roomOnly")}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check aria-hidden className="size-4" strokeWidth={1.25} />
                    {p.freeCancellationUntil
                      ? tr("freeCancel", { date: date.full(p.freeCancellationUntil) })
                      : tr("nonRefundable")}
                  </span>
                </span>
              </span>
              <span className={cn("sm:text-end", plans.length > 1 && "col-start-2 sm:col-start-auto")}>
                <span className="font-display text-fg text-h4 block tabular-nums">
                  {formatNPR(p.price.totalPaisa, locale)}
                </span>
                <span className="text-subtle text-caption block">
                  {tb("nights", { n: q.data.nights })} · {tr("taxesIncluded")}
                </span>
              </span>
            </label>
          ))}
          {offer.roomsLeft <= 2 && (
            <Badge tone="gold" className="w-fit">
              {tr("left", { n: offer.roomsLeft })}
            </Badge>
          )}
        </fieldset>
      )}

      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const code = promoInput.trim().toUpperCase();
          go({ ...state, promo: code || null, ref: null, token: null }, { replace: true });
        }}
      >
        <Field
          label={tr("promoLabel")}
          className="w-56"
          error={q.data?.promo && !q.data.promo.valid ? q.data.promo.message : undefined}
          hint={q.data?.promo?.valid ? q.data.promo.message : undefined}
        >
          {(p) => (
            <Input
              {...p}
              value={promoInput}
              onChange={(e) => {
                setPromoInput(e.target.value);
              }}
              autoComplete="off"
              maxLength={40}
            />
          )}
        </Field>
        <Button type="submit" variant="secondary" size="md">
          {tr("promoApply")}
        </Button>
        {state.promo && (
          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={() => {
              setPromoInput("");
              go({ ...state, promo: null, ref: null, token: null }, { replace: true });
            }}
          >
            {tr("promoRemove")}
          </Button>
        )}
      </form>

      {ready && (
        <details
          className="border-line group border-y"
          open={extrasOpen}
          onToggle={(e) => {
            setExtrasOpen(e.currentTarget.open);
          }}
        >
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <span className="text-h4">{t("experiencesSummary")}</span>
            <span className="text-muted flex items-center gap-3 text-sm">
              {state.extras.length > 0 && t("experiencesChosen", { n: state.extras.length })}
              <ChevronDown
                aria-hidden
                className="size-5 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                strokeWidth={1.25}
              />
            </span>
          </summary>
          <div className="pb-6">
            <ExperiencePicker
              stay={state}
              extras={state.extras}
              onChange={(extras) => {
                go({ ...state, extras, ref: null, token: null }, { replace: true });
              }}
            />
          </div>
        </details>
      )}

      {holdError && (
        <ErrorNotice
          whatsapp={whatsapp}
          action={
            holdError.code === "ROOM_UNAVAILABLE" ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  go({ ...state, room: null, plan: null, extras: [], ref: null, token: null });
                }}
              >
                {tx("otherRoom")}
              </Button>
            ) : undefined
          }
        >
          {errorMessage(hold.error)}
        </ErrorNotice>
      )}

      {ready && (
        <Button
          size="lg"
          className="w-full sm:w-fit"
          loading={hold.isPending}
          disabled={hold.isPending}
          onClick={() => {
            hold.mutate(plan.code);
          }}
        >
          {hold.isPending
            ? tx("holding")
            : state.extras.length > 0
              ? tx("continueWith", { n: state.extras.length })
              : tx("continue")}
        </Button>
      )}
    </div>
  );
}
