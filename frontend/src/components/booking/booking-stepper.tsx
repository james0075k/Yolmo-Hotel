"use client";

import { useTranslations } from "next-intl";
import { Stepper } from "@/components/ui/stepper";
import type { BookStep } from "@/lib/booking/url";

const STEPS: BookStep[] = ["room", "stay", "details"];

/**
 * The 4-step progress stepper: Room → Dates and guests → Details and payment on /book; the fourth, Confirmation,
 * is the /book/confirmation page (BookingConfirmation shows the same stepper there with every step done).
 */
export function BookingStepper({ current }: { current: BookStep | "confirmation" }) {
  const t = useTranslations("book");
  const ui = useTranslations("ui");
  const steps = [...STEPS, "confirmation" as const];
  return (
    <Stepper
      label={t("stepsLabel")}
      doneLabel={ui("stepDone")}
      current={steps.indexOf(current)}
      progressLabel={ui("stepOf", { n: steps.indexOf(current) + 1, total: steps.length })}
      steps={steps.map((s) => ({ id: s, label: t(`steps.${s}`) }))}
      className="border-line border-y py-6"
    />
  );
}
