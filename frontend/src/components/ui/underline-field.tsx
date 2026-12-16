"use client";

import * as LabelPrimitive from "@radix-ui/react-label";
import { CircleAlert } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { FieldControlProps } from "./field";

export interface UnderlineControlProps extends FieldControlProps {
  /** A single space: lets CSS tell an empty field (label rests inside) from a filled one (label floats up). */
  placeholder: string;
}

interface UnderlineFieldProps {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  /** Render the control (use `underlineControlClasses`) with the wiring props. */
  children: (control: UnderlineControlProps) => ReactNode;
}

/**
 * Editorial form field: bottom border only, label floats up when the field has focus or a value.
 * Same wiring as <Field> (ids, aria-describedby, aria-invalid), so it drops into React Hook Form unchanged.
 */
export function UnderlineField({ label, hint, error, required, className, children }: UnderlineFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="float-field relative pt-2">
        {children({
          id,
          placeholder: " ",
          "aria-describedby": describedBy,
          "aria-invalid": error ? true : undefined,
          "aria-required": required ? true : undefined,
        })}
        <LabelPrimitive.Root htmlFor={id} data-float-label="">
          {label}
          {required && (
            <span aria-hidden className="text-danger ms-0.5">
              *
            </span>
          )}
        </LabelPrimitive.Root>
      </div>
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
