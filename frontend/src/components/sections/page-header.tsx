import Image from "next/image";
import { getLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import type { Img } from "@/lib/placeholder-images";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  /** 40–60 word answer-first paragraph (AEO): it should make sense quoted on its own. */
  intro: string;
  crumbs?: { label: string; items: Crumb[] };
  /** With an image the header is a full-bleed photo hero and the header bar floats over it (overlayRoutes). */
  image?: Img;
  children?: ReactNode;
}

/** One h1 per page, answer-first intro, optional breadcrumb trail (+ its BreadcrumbList JSON-LD). */
export async function PageHeader({ title, intro, crumbs, image, children }: PageHeaderProps) {
  const locale = (await getLocale()) === "ne" ? "ne" : "en";
  const trail = crumbs ? (
    <JsonLd
      data={breadcrumbSchema(
        crumbs.items.map((c) => ({ name: c.label, ...(c.href ? { path: c.href } : {}) })),
        locale,
      )}
    />
  ) : null;
  if (image) {
    return (
      <section className="relative isolate -mt-(--header-h) flex min-h-[78svh] items-end overflow-hidden">
        {trail}
        <Image
          src={image.url}
          alt={image.alt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden className="from-shade/80 via-shade/30 to-shade/30 absolute inset-0 -z-10 bg-linear-to-t" />
        <div className="container-site on-photo pt-40 pb-14 md:pb-20">
          <div className="max-w-3xl">
            <h1 className="text-h1 text-on-photo font-light">{title}</h1>
            <p className="text-lead text-on-photo/90 measure mt-6 font-light">{intro}</p>
            {children}
          </div>
        </div>
      </section>
    );
  }
  return (
    <header className={cn("container-site pt-10 pb-12 md:pt-16 md:pb-20")}>
      {trail}
      {crumbs && <Breadcrumbs label={crumbs.label} items={crumbs.items} />}
      <h1 className="text-h1 mt-8 max-w-4xl md:mt-12">{title}</h1>
      <p className="text-lead text-muted measure mt-6 font-light">{intro}</p>
      {children}
    </header>
  );
}

/** A question-shaped H2 with its answer — the AEO building block. */
export function AnswerBlock({ question, answer, id }: { question: string; answer: string; id?: string }) {
  return (
    <section aria-labelledby={id} className="measure">
      <h2 id={id} className="text-h3">
        {question}
      </h2>
      <p className="text-muted mt-4">{answer}</p>
    </section>
  );
}
