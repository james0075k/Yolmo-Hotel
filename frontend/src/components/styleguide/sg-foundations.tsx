"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SgLabel, SgSection } from "./sg-section";

const colours = [
  { token: "fg", cls: "bg-fg", text: "text-on-fg" },
  { token: "band", cls: "bg-band", text: "text-on-band" },
  { token: "muted", cls: "bg-muted", text: "text-on-fg" },
  { token: "subtle", cls: "bg-subtle", text: "text-on-fg" },
  { token: "line-strong", cls: "bg-line-strong", text: "text-fg" },
  { token: "line", cls: "bg-line", text: "text-fg" },
  { token: "soft", cls: "bg-soft border border-line", text: "text-fg" },
  { token: "page", cls: "bg-page border border-line", text: "text-fg" },
  { token: "danger", cls: "bg-danger", text: "text-on-fg" },
  { token: "success", cls: "bg-success", text: "text-on-fg" },
  { token: "warning", cls: "bg-warning", text: "text-on-fg" },
  { token: "info", cls: "bg-info", text: "text-on-fg" },
] as const;

/** Reads the live token values so the page can never drift from tokens.css. */
function useTokenValues(names: readonly string[]): Record<string, string> {
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    setValues(Object.fromEntries(names.map((n) => [n, style.getPropertyValue(`--color-${n}`).trim()])));
  }, [names]);
  return values;
}

const tokenNames = colours.map((c) => c.token);

export function SgFoundations() {
  const t = useTranslations("styleguide");
  const values = useTokenValues(tokenNames);

  return (
    <>
      <SgSection id="colour" title={t("sections.colour")}>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {colours.map((c) => (
            <li key={c.token} className="flex flex-col gap-2">
              <div className={cn("flex aspect-[4/3] items-end p-3 text-sm", c.cls, c.text)}>Aa</div>
              <p className="text-fg text-sm font-medium">--color-{c.token}</p>
              <p className="text-subtle font-mono text-xs">{values[c.token] ?? "…"}</p>
            </li>
          ))}
        </ul>
      </SgSection>

      <SgSection id="type" title={t("sections.type")}>
        <div className="flex flex-col gap-6">
          <p className="text-display font-display text-fg">{t("type.display")}</p>
          <p className="text-h1 font-display text-fg">{t("type.h1")}</p>
          <p className="text-h2 font-display text-fg">{t("type.h2")}</p>
          <p className="text-h3 font-display text-fg">{t("type.h3")}</p>
          <p className="text-h4 font-display text-fg">{t("type.h4")}</p>
          <p className="text-lead text-muted measure font-light">{t("type.lead")}</p>
          <p className="measure">{t("type.body")}</p>
          <p className="text-caption text-subtle">{t("type.caption")}</p>
          <p className="eyebrow text-muted">{t("type.caption")}</p>
          <p className="title-caps text-fg">{t("type.h4")}</p>
          <p lang="ne" className="font-nepali text-lead">
            {t("type.nepali")}
          </p>
        </div>
      </SgSection>

      <SgSection id="shape" title={t("sections.shape")}>
        <div className="grid gap-6 sm:grid-cols-4">
          {(
            [
              ["rounded-input", t("shape.input")],
              ["rounded-card", t("shape.card")],
              ["rounded-glass", t("shape.glass")],
              ["rounded-full", t("shape.pill")],
            ] as const
          ).map(([cls, label]) => (
            <div key={cls}>
              <SgLabel>{label}</SgLabel>
              <div className={cn("bg-surface border-line-strong h-24 border", cls)} />
            </div>
          ))}
        </div>
      </SgSection>
    </>
  );
}
