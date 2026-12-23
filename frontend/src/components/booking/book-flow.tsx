"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useCallback } from "react";
import { useRouter } from "@/i18n/navigation";
import { bookQuery, parseBook, stepOf, type BookState } from "@/lib/booking/url";
import { BookingBar } from "./booking-bar";
import { BookingStepper } from "./booking-stepper";
import { useDateFormat } from "./booking-ui";
import { BookingQueryProvider } from "./query-provider";
import { StepDetails } from "./step-details";
import { StepExtras } from "./step-extras";
import { StepRooms } from "./step-rooms";

/** The whole /book flow. State is the URL (see lib/booking/url.ts); server data comes from TanStack Query. */
export function BookFlow({ whatsapp }: { whatsapp: string | null }) {
  return (
    <BookingQueryProvider>
      <Flow whatsapp={whatsapp} />
    </BookingQueryProvider>
  );
}

function Flow({ whatsapp }: { whatsapp: string | null }) {
  const t = useTranslations("book");
  const b = useTranslations("booking");
  const router = useRouter();
  const params = useSearchParams();
  const state = parseBook(new URLSearchParams(params.toString()));
  const step = stepOf(state);
  const date = useDateFormat();

  const go = useCallback(
    (next: Partial<BookState>, opts?: { replace?: boolean }) => {
      const href = `/book?${bookQuery(next)}`;
      if (opts?.replace) router.replace(href, { scroll: false });
      else router.push(href);
    },
    [router],
  );

  return (
    <div className="flex flex-col gap-12">
      <BookingStepper current={step} />

      {step === "search" && (
        <section aria-labelledby="search-title" className="flex flex-col gap-8">
          <h2 id="search-title" className="text-h2">
            {t("searchTitle")}
          </h2>
          <BookingBar room={state.room} />
        </section>
      )}

      {state.checkIn && state.checkOut && step !== "search" && step !== "details" && (
        <details className="border-line bg-surface group border">
          <summary className="flex min-h-16 cursor-pointer flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-6">
            <span className="text-fg tracking-wide">
              {date.day(state.checkIn)} – {date.day(state.checkOut)} ·{" "}
              {b("guestsSummary", { adults: state.adults, children: state.children })}
            </span>
            <span className="eyebrow text-fg underline-offset-[6px] group-open:hidden hover:underline">
              {t("changeSearch")}
            </span>
          </summary>
          <div className="border-line border-t">
            <BookingBar
              room={state.room}
              initial={{
                checkIn: state.checkIn,
                checkOut: state.checkOut,
                adults: state.adults,
                children: state.children,
              }}
            />
          </div>
        </details>
      )}

      {step === "rooms" && state.checkIn && state.checkOut && (
        <StepRooms state={{ ...state, checkIn: state.checkIn, checkOut: state.checkOut }} go={go} whatsapp={whatsapp} />
      )}

      {step === "extras" && state.checkIn && state.checkOut && state.room && state.plan && (
        <StepExtras
          state={{ ...state, checkIn: state.checkIn, checkOut: state.checkOut, room: state.room, plan: state.plan }}
          go={go}
          whatsapp={whatsapp}
        />
      )}

      {step === "details" && state.ref && state.token && (
        <StepDetails
          bookingRef={state.ref}
          token={state.token}
          whatsapp={whatsapp}
          onSearchAgain={() => {
            go({ ...state, ref: null, token: null, room: null, plan: null, extras: [] });
          }}
        />
      )}
    </div>
  );
}
