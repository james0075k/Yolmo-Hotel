"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
// zod/mini on the client: same validation, a fraction of the bundle (full zod stays server-side).
import * as z from "zod/mini";
import { SuccessIcon } from "@/components/icons/animated";
import { Button } from "@/components/ui/button";
import { UnderlineField } from "@/components/ui/underline-field";
import { Input, underlineControlClasses } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { browserApi } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import { submitForm } from "./submit";

const TYPES = ["PRIVATE_DINING", "WEDDING", "BIRTHDAY", "CORPORATE", "OTHER"] as const;

/** Private dining / events enquiry → POST /v1/events/inquiries (staff + guest emails are sent by the API). */
export function EnquiryForm() {
  const t = useTranslations("events");
  const f = useTranslations("forms");
  const locale = useLocale() === "ne" ? "ne" : "en";
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const schema = z.object({
    type: z.enum(TYPES),
    date: z.optional(z.string()),
    guests: z.coerce.number<string>().check(z.int(), z.gte(1, f("required")), z.lte(500)),
    name: z.string().check(z.trim(), z.minLength(2, f("required"))),
    email: z.pipe(z.string().check(z.trim()), z.email(f("invalidEmail"))),
    phone: z.string().check(z.trim(), z.regex(/^\+?[0-9 ()-]{7,20}$/, f("invalidPhone"))),
    message: z.string().check(z.trim(), z.minLength(10, f("tooShort")), z.maxLength(4000)),
    website: z.optional(z.string()),
  });
  type Values = z.input<typeof schema>;
  const { register, handleSubmit, control, formState, setError } = useForm<Values, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { type: "PRIVATE_DINING", guests: "10" },
  });
  const e = formState.errors;

  const onSubmit = handleSubmit(async (v) => {
    setFormError(null);
    const r = await submitForm(() =>
      browserApi().POST("/v1/events/inquiries", {
        body: { ...v, date: v.date === undefined || v.date === "" ? null : v.date, locale },
      }),
    );
    if (r.kind === "ok") setDone(true);
    else if (r.kind === "fields") {
      for (const [path, message] of Object.entries(r.fields)) setError(path as keyof Values, { message });
    } else setFormError(r.kind === "rateLimited" ? f("rateLimited") : f("failed"));
  });

  if (done) {
    return (
      <div role="status" className="border-line flex items-center gap-5 border px-6 py-10 md:px-10">
        <SuccessIcon size={32} className="text-fg shrink-0" />
        <p className="font-display text-h4 text-fg">{t("success")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={(ev) => void onSubmit(ev)} noValidate className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <UnderlineField label={t("type")} className="sm:col-span-2">
        {(p) => (
          <Controller
            control={control}
            name="type"
            render={({ field }) => (
              <Select
                {...p}
                className="border-0 border-b bg-transparent px-0 pt-4"
                value={field.value}
                onValueChange={field.onChange}
                options={TYPES.map((v) => ({ value: v, label: t(`types.${v}`) }))}
              />
            )}
          />
        )}
      </UnderlineField>
      <UnderlineField label={f("dateOptional")} error={e.date?.message}>
        {(p) => <Input className={underlineControlClasses} {...p} {...register("date")} type="date" />}
      </UnderlineField>
      <UnderlineField label={f("guests")} required error={e.guests?.message}>
        {(p) => (
          <Input
            className={underlineControlClasses}
            {...p}
            {...register("guests")}
            type="number"
            inputMode="numeric"
            min={1}
            max={500}
          />
        )}
      </UnderlineField>
      <UnderlineField label={f("name")} required error={e.name?.message}>
        {(p) => <Input className={underlineControlClasses} {...p} {...register("name")} autoComplete="name" />}
      </UnderlineField>
      <UnderlineField label={f("email")} required error={e.email?.message}>
        {(p) => (
          <Input className={underlineControlClasses} {...p} {...register("email")} type="email" autoComplete="email" />
        )}
      </UnderlineField>
      <UnderlineField
        label={f("phone")}
        hint={f("phoneHint")}
        required
        error={e.phone?.message}
        className="sm:col-span-2"
      >
        {(p) => (
          <Input className={underlineControlClasses} {...p} {...register("phone")} type="tel" autoComplete="tel" />
        )}
      </UnderlineField>
      <UnderlineField label={f("message")} required error={e.message?.message} className="sm:col-span-2">
        {(p) => (
          <textarea
            {...p}
            {...register("message")}
            rows={5}
            className={cn(underlineControlClasses, "h-auto min-h-28 pt-7 pb-2")}
          />
        )}
      </UnderlineField>
      <input {...register("website")} type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="mt-4 flex flex-col gap-3 sm:col-span-2">
        <Button type="submit" loading={formState.isSubmitting} className="w-fit">
          {formState.isSubmitting ? f("sending") : t("submit")}
        </Button>
        {formError && (
          <p role="alert" className="text-danger text-caption">
            {formError}
          </p>
        )}
      </div>
    </form>
  );
}
