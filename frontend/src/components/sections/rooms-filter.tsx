"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface FilterItem {
  key: string;
  /** Value the item matches, e.g. its view. */
  group: string;
  node: ReactNode;
}

interface RoomsFilterProps {
  items: FilterItem[];
  /** First option is "all". Labels already include counts, e.g. "All accommodations (9)". */
  options: { value: string; label: string }[];
  /** `shown[n]` = the announcement for n visible rooms (plural forms resolved on the server). */
  labels: { current: string; filter: string; shown: string[] };
}

/**
 * "Currently viewing / ALL ACCOMMODATIONS (n)": a sticky bar under the header with a dropdown that filters the rooms
 * already on the page (no new request). The cards are server-rendered; this only chooses which to show.
 */
export function RoomsFilter({ items, options, labels }: RoomsFilterProps) {
  const [value, setValue] = useState("all");
  const visible = value === "all" ? items : items.filter((i) => i.group === value);
  const canFilter = options.length > 2;

  return (
    <>
      <div className="bg-page/95 border-line sticky top-(--header-h) z-30 -mx-5 mb-10 border-b px-5 backdrop-blur-sm md:-mx-8 md:px-8 lg:-mx-12 lg:px-12">
        <SelectPrimitive.Root value={value} onValueChange={setValue} disabled={!canFilter}>
          <SelectPrimitive.Trigger
            aria-label={labels.filter}
            className="flex min-h-18 w-full items-center justify-between gap-4 py-3 text-start disabled:cursor-default"
          >
            <span className="flex flex-col gap-1.5">
              <span className="eyebrow text-muted">{labels.current}</span>
              <span className="title-caps text-fg">
                <SelectPrimitive.Value />
              </span>
            </span>
            {canFilter && (
              <SelectPrimitive.Icon>
                <ChevronDown aria-hidden className="text-fg size-4" strokeWidth={1.25} />
              </SelectPrimitive.Icon>
            )}
          </SelectPrimitive.Trigger>
          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              position="popper"
              sideOffset={0}
              className="border-line bg-surface shadow-float z-50 w-(--radix-select-trigger-width) border data-[state=open]:animate-[fade-in_var(--duration-menu)_var(--ease-mist)]"
              data-lenis-prevent
            >
              <SelectPrimitive.Viewport className="py-2">
                {options.map((o) => (
                  <SelectPrimitive.Item
                    key={o.value}
                    value={o.value}
                    className={cn(
                      "title-caps text-muted relative flex min-h-12 cursor-pointer items-center ps-10 pe-4 outline-none select-none",
                      "data-highlighted:bg-soft data-highlighted:text-fg data-[state=checked]:text-fg",
                    )}
                  >
                    <SelectPrimitive.ItemIndicator className="absolute start-4">
                      <Check aria-hidden className="size-4" strokeWidth={1.25} />
                    </SelectPrimitive.ItemIndicator>
                    <SelectPrimitive.ItemText>{o.label}</SelectPrimitive.ItemText>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.Viewport>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        </SelectPrimitive.Root>
      </div>

      <p role="status" className="sr-only">
        {labels.shown[visible.length]}
      </p>
      <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {visible.map((i) => (
          <li key={i.key} className="min-w-0">
            {i.node}
          </li>
        ))}
      </ul>
    </>
  );
}
