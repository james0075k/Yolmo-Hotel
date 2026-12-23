"use client";

import { useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { useRouter } from "@/i18n/navigation";
import { bookQuery, parseBook, stepOf, type BookState } from "@/lib/booking/url";
import { BookingStepper } from "./booking-stepper";
import { BookingQueryProvider } from "./query-provider";
import { StepDetails } from "./step-details";
import { StepRoom, type BookRoom } from "./step-room";
import { StepStay } from "./step-stay";

/**
 * The whole /book flow, in front-desk order: room → dates, nights and guests → details → payment.
 * State is the URL (see lib/booking/url.ts); server data comes from TanStack Query. The room list comes from the
 * server page, so step 1 works even where the booking API isn't reachable (the Vercel preview).
 */
export function BookFlow({ whatsapp, rooms }: { whatsapp: string | null; rooms: BookRoom[] }) {
  return (
    <BookingQueryProvider>
      <Flow whatsapp={whatsapp} rooms={rooms} />
    </BookingQueryProvider>
  );
}

function Flow({ whatsapp, rooms }: { whatsapp: string | null; rooms: BookRoom[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const state = parseBook(new URLSearchParams(params.toString()));
  const room = rooms.find((r) => r.slug === state.room);
  // A room slug we don't know (old link, room switched off) goes back to the room list instead of a dead end.
  const step = stepOf(state) === "stay" && !room && rooms.length > 0 ? "room" : stepOf(state);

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

      {step === "room" && <StepRoom rooms={rooms} state={state} go={go} whatsapp={whatsapp} />}

      {step === "stay" && state.room && (
        <StepStay
          // The date picker keeps its own draft: start it again when the URL's stay changes (back/forward).
          key={`${state.room}|${state.checkIn ?? ""}|${state.checkOut ?? ""}`}
          room={room}
          state={{ ...state, room: state.room }}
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
            go({ ...state, ref: null, token: null, plan: null, extras: [] });
          }}
        />
      )}
    </div>
  );
}
