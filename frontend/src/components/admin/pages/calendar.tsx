"use client";

import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { adminApi, call, type S } from "@/lib/admin/api";
import { addDays, dayShort, todayNepal } from "@/lib/admin/format";
import { cn } from "@/lib/utils";
import { AdminPage, ErrorBox, FilterSelect, Loading, useUrlParams } from "../kit";

type Night = S["AdminCalendar"]["nights"][number];

/** Colour AND text/pattern: state is never shown by colour alone (WCAG 1.4.1). */
const STATE: Record<Night["state"] | "free" | "out", { label: string; cell: string }> = {
  free: { label: "Free", cell: "bg-surface" },
  hold: {
    label: "Held online (unpaid)",
    cell: "bg-warning/10 text-warning [background-image:repeating-linear-gradient(45deg,transparent_0_6px,color-mix(in_oklab,var(--color-warning)_25%,transparent)_6px_8px)]",
  },
  confirmed: { label: "Confirmed", cell: "bg-success/15 text-success" },
  "checked-in": { label: "In house", cell: "bg-fg text-on-fg" },
  "checked-out": { label: "Checked out", cell: "bg-wash text-muted" },
  attention: { label: "Needs attention", cell: "bg-danger/15 text-danger" },
  out: { label: "Out of order", cell: "bg-line-strong" },
};

export function RoomCalendar() {
  const url = useUrlParams();
  const from = url.get("from") || todayNepal();
  const days = url.get("days") === "30" ? 30 : 14;
  const q = useQuery({
    queryKey: ["calendar", from, days],
    queryFn: () => call(adminApi().GET("/v1/admin/calendar", { params: { query: { from, days } } })),
    refetchInterval: 60_000,
  });

  const shift = (n: number) => {
    url.set({ from: addDays(from, n) });
  };
  const today = todayNepal();

  return (
    <AdminPage
      title="Room calendar"
      description="Who is in which room. Select a booking to open it."
      actions={
        <div className="flex items-end gap-2">
          <Button
            variant="secondary"
            size="sm"
            aria-label={`Previous ${String(days)} days`}
            onClick={() => {
              shift(-days);
            }}
          >
            <ChevronLeft aria-hidden className="size-4" />
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              url.set({ from: null });
            }}
          >
            Today
          </Button>
          <Button
            variant="secondary"
            size="sm"
            aria-label={`Next ${String(days)} days`}
            onClick={() => {
              shift(days);
            }}
          >
            <ChevronRight aria-hidden className="size-4" />
          </Button>
          <FilterSelect
            label="Show"
            value={String(days)}
            onChange={(v) => {
              url.set({ days: v === "14" ? null : v });
            }}
            options={[
              { value: "14", label: "14 days" },
              { value: "30", label: "30 days" },
            ]}
          />
        </div>
      }
    >
      <ul className="flex flex-wrap gap-4 text-xs" aria-label="Legend">
        {Object.entries(STATE).map(([k, v]) => (
          <li key={k} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("border-line inline-block size-4 rounded border", v.cell)} />
            {v.label}
          </li>
        ))}
      </ul>
      {q.isPending ? (
        <Loading rows={8} />
      ) : q.isError ? (
        <ErrorBox error={q.error} retry={() => void q.refetch()} />
      ) : (
        <Grid data={q.data} today={today} />
      )}
    </AdminPage>
  );
}

function Grid({ data, today }: { data: S["AdminCalendar"]; today: string }) {
  const byCell = new Map(data.nights.map((n) => [`${n.roomId}|${n.date}`, n]));
  return (
    <div
      className="border-line bg-surface overflow-x-auto border"
      role="region"
      aria-label="Rooms by date"
      tabIndex={0}
    >
      <table className="border-collapse text-xs">
        <thead>
          <tr>
            <th scope="col" className="bg-surface sticky left-0 z-10 px-3 py-2 text-start">
              Room
            </th>
            {data.dates.map((d) => (
              <th
                key={d}
                scope="col"
                className={cn(
                  "min-w-20 px-1 py-2 text-center font-medium whitespace-nowrap",
                  d === today && "text-muted",
                )}
              >
                {dayShort(d)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rooms.map((r) => (
            <tr key={r.id} className="border-line border-t">
              <th
                scope="row"
                className="bg-surface sticky left-0 z-10 px-3 py-2 text-start font-medium whitespace-nowrap"
              >
                {r.number}
                <span className="text-muted block font-normal">{r.roomType.name}</span>
              </th>
              {data.dates.map((d, i) => {
                const n = byCell.get(`${r.id}|${d}`);
                const prev = byCell.get(`${r.id}|${data.dates[i - 1] ?? ""}`);
                const starts = n?.bookingId && n.bookingId !== prev?.bookingId;
                const state = r.status === "OUT_OF_ORDER" ? STATE.out : n ? STATE[n.state] : STATE.free;
                return (
                  <td key={d} className={cn("border-line h-12 border-s p-0", state.cell)}>
                    {n?.bookingId ? (
                      <Link
                        href={`/admin/bookings/${n.bookingId}`}
                        className="flex h-full items-center px-1.5 hover:underline"
                        aria-label={`Room ${r.number}, ${dayShort(d)}: ${n.guest ?? "guest"} (${n.ref ?? ""}), ${state.label}`}
                      >
                        {starts ? (
                          <span className="truncate font-medium">{n.guest ?? n.ref}</span>
                        ) : (
                          <span aria-hidden>·</span>
                        )}
                      </Link>
                    ) : (
                      <span className="sr-only">
                        Room {r.number}, {dayShort(d)}: {state.label}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
