import { MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { whatsappHref } from "@/lib/contact";

/** Shown when the API couldn't be reached while rendering. Calm serif message, with a human fallback. */
export async function DataUnavailable({ whatsapp }: { whatsapp?: string | null | undefined }) {
  const t = await getTranslations("common");
  const href = whatsappHref(whatsapp ?? process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
  return (
    <div role="status" className="border-line flex flex-col items-start gap-3 border px-6 py-10 md:px-10 md:py-12">
      <p className="font-display text-fg text-h3">{t("unavailableTitle")}</p>
      <p className="text-muted measure">{t("unavailableBody")}</p>
      {href && (
        <a
          href={href}
          className="eyebrow text-fg mt-3 inline-flex min-h-11 w-fit items-center gap-2.5 underline-offset-[6px] hover:underline"
        >
          <MessageCircle aria-hidden className="size-4" strokeWidth={1.25} />
          {t("whatsapp")}
        </a>
      )}
    </div>
  );
}

/** Empty list: a quiet serif line instead of nothing. */
export function EmptyState({ children }: { children: string }) {
  return (
    <p className="border-line font-display text-muted text-h4 border px-6 py-12 text-center font-light">{children}</p>
  );
}
