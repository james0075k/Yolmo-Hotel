import { ArrowRight, Mail, MessageCircle, Phone, Smartphone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import type { Schemas } from "@/lib/api/server";
import { mailtoHref, telHref, viberHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

/** WhatsApp first (how guests in Nepal and India reach hotels), then Viber, phones, email. Missing data → no link. */
export async function ContactLinks({
  hotel,
  message,
  layout = "rows",
}: {
  hotel: Schemas["PublicSettings"]["hotel"] | null;
  message?: string;
  /** rows = hairline list (contact page) · buttons = compact button row (inside other pages' sections). */
  layout?: "rows" | "buttons";
}) {
  const t = await getTranslations("common");
  // Two numbers → each "Call" button names its number, so guests can tell them apart.
  const two = Boolean(telHref(hotel?.phone) && telHref(hotel?.phone2));
  const callLabel = (n: string | undefined) => (two && n ? `${t("call")} ${n}` : t("call"));
  const links = [
    { href: whatsappHref(hotel?.whatsapp, message), label: t("whatsapp"), icon: MessageCircle, primary: true },
    { href: viberHref(hotel?.whatsapp ?? hotel?.phone), label: t("viber"), icon: Smartphone, primary: false },
    { href: telHref(hotel?.phone), label: callLabel(hotel?.phone), icon: Phone, primary: false },
    { href: telHref(hotel?.phone2), label: callLabel(hotel?.phone2), icon: Phone, primary: false },
    { href: mailtoHref(hotel?.email), label: t("email"), icon: Mail, primary: false },
  ].filter((l): l is typeof l & { href: string } => Boolean(l.href));

  if (links.length === 0) {
    return <p className="text-muted">{t("todo")}</p>;
  }
  if (layout === "buttons") {
    return (
      <ul className="flex flex-wrap gap-3">
        {links.map(({ href, label, icon: Icon, primary }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(buttonVariants({ variant: primary ? "primary" : "secondary" }))}
            >
              <Icon aria-hidden className="size-4" strokeWidth={1.25} />
              {label}
            </a>
          </li>
        ))}
      </ul>
    );
  }
  // Hairline-separated rows: tracked label, thin icon, arrow that moves on hover.
  return (
    <ul className="border-line divide-line divide-y border-y">
      {links.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group hover:bg-soft flex min-h-16 items-center gap-4 px-1 transition-colors duration-150"
          >
            <Icon aria-hidden className="text-subtle size-[18px] shrink-0" strokeWidth={1.25} />
            <span className="eyebrow text-fg flex-1">{label}</span>
            <ArrowRight
              aria-hidden
              className="text-fg size-4 shrink-0 transition-transform duration-(--duration-menu) group-hover:translate-x-1 rtl:rotate-180"
              strokeWidth={1.25}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
