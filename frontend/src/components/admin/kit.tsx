"use client";

import { CircleAlert, Inbox } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useId, useState, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { errorText } from "@/lib/admin/api";
import { paisaToRupeesInput, rupeesToPaisa, STATUS_LABEL } from "@/lib/admin/format";
import { cn } from "@/lib/utils";

/* Small building blocks every admin screen uses. Same tokens as the site; denser, no glass. */

export function AdminPage({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8">
      <header className="border-line flex flex-wrap items-end justify-between gap-4 border-b pb-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-h2 font-light">{title}</h1>
          {description && <p className="text-muted text-sm">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </header>
      {children}
    </div>
  );
}

export function Card({
  title,
  actions,
  children,
  className,
}: {
  title?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border-line bg-surface flex flex-col gap-5 border p-6", className)}>
      {(title ?? actions) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="eyebrow text-fg">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

/** Muted status colours: green = settled, amber = waiting on someone, red = act now, slate = done. */
const STATUS_TONE: Record<string, "neutral" | "success" | "warning" | "danger" | "info"> = {
  CONFIRMED: "success",
  CHECKED_IN: "success",
  PAID: "success",
  SUCCEEDED: "success",
  HOLD: "warning",
  PENDING_PAYMENT: "warning",
  PENDING: "warning",
  NEW: "warning",
  REQUESTED: "warning",
  NEEDS_ATTENTION: "danger",
  FAILED: "danger",
  CHECKED_OUT: "info",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge tone={STATUS_TONE[status] ?? "neutral"}>
      {STATUS_LABEL[status] ?? status.toLowerCase().replace(/_/g, " ")}
    </Badge>
  );
}

export function EmptyState({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="border-line flex flex-col items-center gap-4 border p-12 text-center">
      <Inbox aria-hidden className="text-subtle size-8" strokeWidth={1} />
      <p className="font-display text-muted text-h4">{title}</p>
      {action}
    </div>
  );
}

export function ErrorBox({ error, retry }: { error: unknown; retry?: () => void }) {
  return (
    <div
      role="alert"
      className="border-danger/40 border-s-danger bg-surface flex flex-wrap items-center gap-3 border border-s-2 p-4"
    >
      <CircleAlert aria-hidden className="text-danger size-5" strokeWidth={1.25} />
      <span className="flex-1">{errorText(error)}</span>
      {retry && (
        <Button size="sm" variant="secondary" onClick={retry}>
          Try again
        </Button>
      )}
    </div>
  );
}

export function Loading({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-busy="true" className="flex flex-col gap-2">
      <span className="sr-only">Loading…</span>
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-14" />
      ))}
    </div>
  );
}

/** Destructive or important actions: says what will happen, needs a second click. */
export function ConfirmButton({
  label,
  title,
  consequence,
  confirmLabel,
  onConfirm,
  variant = "secondary",
  busy = false,
  disabled = false,
  children,
}: {
  label: ReactNode;
  title: string;
  consequence: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  variant?: "secondary" | "solid" | "ghost" | "primary";
  busy?: boolean;
  disabled?: boolean;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        <Button size="sm" variant={variant} disabled={disabled}>
          {label}
        </Button>
      }
      title={title}
      description={consequence}
      footer={
        <>
          <Button
            variant="ghost"
            onClick={() => {
              setOpen(false);
            }}
          >
            Keep as is
          </Button>
          <Button
            variant="solid"
            loading={busy}
            disabled={busy}
            onClick={() => {
              onConfirm();
              setOpen(false);
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Dialog>
  );
}

/** Filters live in the URL: shareable, survive refresh, back button works. */
export function useUrlParams() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const get = (key: string) => params.get(key) ?? "";
  const set = useCallback(
    (patch: Record<string, string | null | undefined>) => {
      const next = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(patch)) {
        if (v === null || v === undefined || v === "") next.delete(k);
        else next.set(k, v);
      }
      const q = next.toString();
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );
  return { get, set, params };
}

export function LoadMore({ hasMore, loading, onClick }: { hasMore: boolean; loading: boolean; onClick: () => void }) {
  if (!hasMore) return null;
  return (
    <div className="flex justify-center">
      <Button variant="secondary" size="sm" loading={loading} disabled={loading} onClick={onClick}>
        Load more
      </Button>
    </div>
  );
}

/** Rupees in the input, paisa in the value. */
export function MoneyField({
  label,
  value,
  onChange,
  error,
  hint,
  required,
  allowEmpty = false,
  className,
}: {
  label: string;
  value: number | null;
  onChange: (paisa: number | null) => void;
  error?: string | undefined;
  hint?: string;
  required?: boolean;
  allowEmpty?: boolean;
  className?: string;
}) {
  const [text, setText] = useState(paisaToRupeesInput(value));
  const [local, setLocal] = useState<string | null>(null);
  return (
    <Field label={label} error={error ?? local ?? undefined} hint={hint} required={required} className={className}>
      {(p) => (
        <div className="relative">
          <span
            aria-hidden
            className="text-muted pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-sm"
          >
            NPR
          </span>
          <Input
            {...p}
            inputMode="decimal"
            className="ps-14"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (e.target.value.trim() === "" && allowEmpty) {
                setLocal(null);
                onChange(null);
                return;
              }
              const paisa = rupeesToPaisa(e.target.value);
              setLocal(paisa === null ? "Enter an amount in rupees, e.g. 12500 or 12500.50" : null);
              if (paisa !== null) onChange(paisa);
            }}
          />
        </div>
      )}
    </Field>
  );
}

/** English (required) + Nepali (optional) versions of one text, side by side on tablets. */
export function LocalizedFields({
  label,
  value,
  onChange,
  multiline = false,
  error,
  required = true,
}: {
  label: string;
  value: { en: string; ne?: string | undefined };
  onChange: (v: { en: string; ne?: string }) => void;
  multiline?: boolean;
  error?: string | undefined;
  required?: boolean;
}) {
  const area =
    " border-line-strong bg-surface text-body text-fg focus-visible:border-fg min-h-28 w-full border px-4 py-3";
  const set = (lang: "en" | "ne", text: string) => {
    const next: { en: string; ne?: string } = { en: value.en };
    if (value.ne) next.ne = value.ne;
    if (lang === "en") next.en = text;
    else if (text) next.ne = text;
    else delete next.ne;
    onChange(next);
  };
  return (
    <fieldset className="grid gap-3 md:grid-cols-2">
      <legend className="text-fg mb-1.5 text-sm font-medium">{label}</legend>
      {(["en", "ne"] as const).map((lang) => (
        <Field
          key={lang}
          label={lang === "en" ? "English" : "नेपाली (Nepali, optional — English is shown if empty)"}
          required={lang === "en" && required}
          error={lang === "en" ? error : undefined}
        >
          {(p) =>
            multiline ? (
              <textarea
                {...p}
                lang={lang}
                className={area}
                value={value[lang] ?? ""}
                onChange={(e) => {
                  set(lang, e.target.value);
                }}
              />
            ) : (
              <Input
                {...p}
                lang={lang}
                value={value[lang] ?? ""}
                onChange={(e) => {
                  set(lang, e.target.value);
                }}
              />
            )
          }
        </Field>
      ))}
    </fieldset>
  );
}

/** Accessible on/off switch for quick toggles (the one place optimistic updates are used). */
export function Toggle({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => {
        onChange(!checked);
      }}
      className={cn(
        "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors disabled:opacity-50",
        checked ? "bg-fg" : "bg-line-strong",
      )}
    >
      <span
        className={cn(
          "bg-surface inline-block size-5 rounded-full transition-transform",
          checked ? "translate-x-6" : "translate-x-1",
        )}
      />
    </button>
  );
}

/** Plain select for filters (native: fastest on tablets, accessible by default). */
export function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-muted text-xs">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
        className="border-line-strong bg-surface h-11 border px-3 text-sm"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Id of the item being edited in an "edit or create" dialog (call only on the edit branch). */
export function idOf(v: { id: string } | "new" | null): string {
  return v !== null && v !== "new" ? v.id : "";
}
