"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
// zod/mini on the client: same validation, a fraction of the bundle (full zod stays server-side).
import * as z from "zod/mini";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { SuccessIcon } from "@/components/icons/animated";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input, underlineControlClasses } from "@/components/ui/input";
import { UnderlineField } from "@/components/ui/underline-field";
import { browserApi } from "@/lib/api/client";
import { submitForm } from "./submit";

export function NewsletterForm({
  onDark = false,
  variant = "boxed",
}: {
  onDark?: boolean;
  /** boxed = input + button (bands) · underline = editorial underline field with an arrow button (footer). */
  variant?: "boxed" | "underline";
}) {
  const t = useTranslations("newsletter");
  const f = useTranslations("forms");
  const locale = useLocale() === "ne" ? "ne" : "en";
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const schema = z.object({
    email: z.pipe(z.string().check(z.trim()), z.email(f("invalidEmail"))),
    website: z.optional(z.string()),
  });
  const { register, handleSubmit, formState, setError } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    const r = await submitForm(() => browserApi().POST("/v1/newsletter", { body: { ...values, locale } }));
    if (r.kind === "ok") setDone(true);
    else if (r.kind === "fields") setError("email", { message: f("invalidEmail") });
    else setFormError(r.kind === "rateLimited" ? f("rateLimited") : f("failed"));
  });

  if (done) {
    return (
      <p role="status" className="flex items-center gap-3 font-medium">
        <SuccessIcon size={24} className={onDark ? "text-on-band" : "text-fg"} />
        {t("success")}
      </p>
    );
  }

  const honeypot = (
    // Honeypot: hidden from people and assistive tech; bots fill it in.
    <input {...register("website")} type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
  );

  if (variant === "underline") {
    return (
      <form onSubmit={(e) => void onSubmit(e)} noValidate className="flex flex-col gap-3">
        <div className="flex items-end gap-2">
          <UnderlineField label={t("email")} error={formState.errors.email?.message} className="flex-1">
            {(p) => (
              <input
                {...p}
                {...register("email")}
                type="email"
                autoComplete="email"
                className={underlineControlClasses}
              />
            )}
          </UnderlineField>
          {honeypot}
          <button
            type="submit"
            aria-label={formState.isSubmitting ? f("sending") : t("submit")}
            title={t("submit")}
            disabled={formState.isSubmitting}
            aria-busy={formState.isSubmitting || undefined}
            className="border-line-strong text-fg hover:border-fg hover:bg-fg hover:text-on-fg inline-flex size-12 shrink-0 items-center justify-center self-start border transition-colors duration-150 disabled:opacity-50"
          >
            {formState.isSubmitting ? (
              <LoaderCircle aria-hidden className="size-4 animate-spin" strokeWidth={1.25} />
            ) : (
              <ArrowRight aria-hidden className="size-4 rtl:rotate-180" strokeWidth={1.25} />
            )}
          </button>
        </div>
        {formError && (
          <p role="alert" className="text-danger text-caption">
            {formError}
          </p>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <Field label={t("email")} error={formState.errors.email?.message} className="flex-1 [&_label]:sr-only">
        {(p) => <Input {...p} {...register("email")} type="email" autoComplete="email" placeholder={t("email")} />}
      </Field>
      {honeypot}
      <Button type="submit" loading={formState.isSubmitting} className="h-12 shrink-0">
        {formState.isSubmitting ? f("sending") : t("submit")}
      </Button>
      {formError && (
        <p role="alert" className="text-danger text-caption sm:basis-full">
          {formError}
        </p>
      )}
    </form>
  );
}
