"use client";

import * as LabelPrimitive from "@radix-ui/react-label";
import { CircleAlert } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface FieldControlProps {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": true | undefined;
  "aria-required": true | undefined;
}

interface FieldProps {
  label: ReactNode;
  hint?: ReactNode;
  /** Error message: explains what happened and how to fix it (content voice). */
  error?: ReactNode;
  required?: boolean;
  className?: string;
  /** Render the control with the wiring props (id, aria-describedby, aria-invalid). */
  children: (control: FieldControlProps) => ReactNode;
}

/** Label + control + hint + error, with ids and ARIA wired correctly. Works with React Hook Form. */
export function Field({ label, hint, error, required, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <LabelPrimitive.Root htmlFor={id} className="eyebrow text-muted">
        {label}
        {required && (
          <span aria-hidden className="text-danger ms-0.5">
            *
          </span>
        )}
      </LabelPrimitive.Root>
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
        "aria-required": required ? true : undefined,
      })}
      {hint && !error && (
        <p id={hintId} className="text-subtle text-caption">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-danger text-caption flex items-start gap-1.5">
          <CircleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.25} />
          {error}
        </p>
      )}
    </div>
  );
}
