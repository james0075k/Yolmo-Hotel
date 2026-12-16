"use client";

import { createColumnHelper, tableFeatures, useTable, type RowData } from "@tanstack/react-table";
import { cn } from "@/lib/utils";

/*
 * Staff tables: TanStack Table renders; the API does filtering, sorting and paging (filters live in the URL).
 * Sticky header, 14px text, whole row clickable when `onRowClick` is given (and keyboard reachable).
 */

export const features = tableFeatures({});
/** Build columns with `columnsFor<Row>()` → `helper.columns([...])` (keeps each column's value type). */
export const columnsFor = <T extends RowData>() => createColumnHelper<typeof features, T>();
export type Columns<T extends RowData> = ReturnType<ReturnType<typeof columnsFor<T>>["columns"]>;

export function DataTable<T extends RowData>({
  columns,
  data,
  label,
  onRowClick,
  rowLabel,
}: {
  columns: Columns<T>;
  data: T[];
  label: string;
  onRowClick?: (row: T) => void;
  /** Accessible name for the row action, e.g. "Open booking YLM-7KQ2M". */
  rowLabel?: (row: T) => string;
}) {
  const table = useTable({ features, columns, data });
  return (
    <div className="border-line bg-surface overflow-x-auto border" role="region" aria-label={label} tabIndex={0}>
      <table className="w-full border-collapse text-sm">
        <thead className="bg-surface sticky top-0 z-10">
          {table.getHeaderGroups().map((g) => (
            <tr key={g.id}>
              {g.headers.map((h) => (
                <th
                  key={h.id}
                  scope="col"
                  className="text-subtle border-line h-12 border-b px-5 text-start text-[0.6875rem] font-medium tracking-[0.18em] whitespace-nowrap uppercase"
                >
                  {h.isPlaceholder ? null : <table.FlexRender header={h} />}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className={cn(
                "border-line h-14 border-t first:border-t-0",
                onRowClick && "hover:bg-soft focus-within:bg-soft cursor-pointer transition-colors duration-150",
              )}
              onClick={
                onRowClick
                  ? () => {
                      onRowClick(row.original);
                    }
                  : undefined
              }
            >
              {row.getAllCells().map((cell, i) => (
                <td key={cell.id} className="px-5 py-3 align-middle">
                  {i === 0 && onRowClick ? (
                    <button
                      type="button"
                      className="text-fg text-start font-medium underline-offset-4 hover:underline"
                      aria-label={rowLabel?.(row.original)}
                      onClick={(e) => {
                        e.stopPropagation();
                        onRowClick(row.original);
                      }}
                    >
                      <table.FlexRender cell={cell} />
                    </button>
                  ) : (
                    <table.FlexRender cell={cell} />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
