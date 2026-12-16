import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Schemas } from "@/lib/api/server";
import { socialLinks } from "@/lib/contact";
import { cn } from "@/lib/utils";

/**
 * The hotel's social profiles from admin → Settings → Social. Labelled pills (Lucide has no brand logos, and
 * look-alike logos would be off-brand): uppercase tracked text links, each opening in a new tab. Nothing set → renders nothing.
 */
export async function SocialLinks({
  social,
  tone = "light",
  className,
}: {
  social: Schemas["PublicSettings"]["social"] | null | undefined;
  /** light = on white (contact page) · dark = on the ink footer */
  tone?: "light" | "dark";
  className?: string;
}) {
  const links = socialLinks(social);
  if (links.length === 0) return null;
  const t = await getTranslations("social");
  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-1", className)}>
      {links.map(({ key, href }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer me"
            className={cn(
              "eyebrow group inline-flex min-h-11 items-center gap-1.5",
              "transition-colors duration-150 ease-(--ease-steep)",
              tone === "dark" ? "text-on-band/80 hover:text-on-band" : "text-muted hover:text-fg",
            )}
          >
            {t(key)}
            <ArrowUpRight
              aria-hidden
              className="size-3.5 transition-transform duration-(--duration-menu) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.25}
            />
            <span className="sr-only">{t("opensNewTab")}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
