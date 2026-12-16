import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LazyFooterNewsletter } from "@/components/forms/lazy-forms";
import { SocialLinks } from "@/components/sections/social-links";
import { Link } from "@/i18n/navigation";
import { api } from "@/lib/api/server";
import { mailtoHref, telHref } from "@/lib/contact";
import type { Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { primaryNav, secondaryNav } from "./nav-items";

/**
 * Ink footer: serif wordmark, newsletter, tracked link columns, contact. Contact details and social links come from admin → Settings (cached, revalidated on save);
 * a detail that hasn't been filled in yet shows its [[TODO]] marker instead.
 */
export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const settings = await api.settings();
  const hotel = settings?.hotel;
  const address = (locale === "ne" ? (hotel?.address.ne ?? hotel?.address.en) : hotel?.address.en) ?? "";
  const phones = [hotel?.phone, hotel?.phone2].flatMap((n) => {
    const href = telHref(n);
    return href && n ? [{ n, href }] : [];
  });
  const email = mailtoHref(hotel?.email);
  const year = new Date().getFullYear();
  const link = "eyebrow text-fg/80 hover:text-fg inline-flex min-h-10 items-center transition-colors duration-150";
  const heading = "eyebrow text-muted font-sans";
  const detail = "text-muted flex gap-3 text-sm";

  return (
    <footer className="tone-dark border-line border-t">
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-14 py-20 md:py-24 lg:grid-cols-12 lg:gap-10">
        <div className="col-span-2 flex flex-col gap-6 lg:col-span-5 lg:pe-12">
          <p className="font-display text-fg text-[2.5rem] leading-none font-light tracking-[0.06em]">Yolmo</p>
          <p className="text-muted measure text-sm">{t("blurb")}</p>
          <div className="mt-4 flex max-w-md flex-col gap-2">
            <h2 className={heading}>{t("newsletterTitle")}</h2>
            <p className="text-muted text-sm">{t("newsletterBody")}</p>
            <LazyFooterNewsletter />
          </div>
        </div>

        <nav aria-label={t("stay")} className="lg:col-span-2">
          <h2 className={heading}>{t("stay")}</h2>
          <ul className="mt-5">
            {primaryNav.map((i) => (
              <li key={i.key}>
                <Link href={i.href} className={link}>
                  {nav(i.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("more")} className="lg:col-span-2">
          <h2 className={heading}>{t("more")}</h2>
          <ul className="mt-5">
            {secondaryNav.map((i) => (
              <li key={i.key}>
                <Link href={i.href} className={link}>
                  {nav(i.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="col-span-2 flex flex-col gap-4 not-italic lg:col-span-3">
          <h2 className={heading}>{t("contact")}</h2>
          <p className={cn(detail, "mt-1")}>
            <MapPin aria-hidden className="mt-1 size-4 shrink-0" strokeWidth={1.25} />
            <span className="whitespace-pre-line">
              {address && !address.includes("[[TODO") ? address : t("address")}
            </span>
          </p>
          {phones.length > 0 ? (
            phones.map(({ n, href }) => (
              <a key={href} href={href} className={cn(detail, "hover:text-fg min-h-10 items-center")}>
                <Phone aria-hidden className="size-4 shrink-0" strokeWidth={1.25} />
                {n}
              </a>
            ))
          ) : (
            <p className={detail}>
              <Phone aria-hidden className="mt-1 size-4 shrink-0" strokeWidth={1.25} />
              {t("phone")}
            </p>
          )}
          {email && hotel ? (
            <a href={email} className={cn(detail, "hover:text-fg min-h-10 items-center break-all")}>
              <Mail aria-hidden className="size-4 shrink-0" strokeWidth={1.25} />
              {hotel.email}
            </a>
          ) : (
            <p className={detail}>
              <Mail aria-hidden className="mt-1 size-4 shrink-0" strokeWidth={1.25} />
              {t("email")}
            </p>
          )}
          <SocialLinks social={settings?.social} tone="dark" className="mt-2" />
        </address>
      </div>

      <div className="border-line border-t">
        <div className="container-site text-muted flex flex-col gap-3 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p className="tracking-wide">{t("copyright", { year })}</p>
          <nav aria-label={t("legal")}>
            <ul className="flex flex-wrap gap-x-6">
              <li>
                <Link href="/legal/privacy" className={link}>
                  {nav("privacy")}
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className={link}>
                  {nav("terms")}
                </Link>
              </li>
              <li>
                <Link href="/legal/cancellation" className={link}>
                  {nav("cancellation")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
