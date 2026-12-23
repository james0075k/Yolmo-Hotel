"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { BookingBar } from "@/components/booking/booking-bar";
import { GsapSection, type GsapSceneContext } from "@/components/motion/gsap-section";
import { WeatherChip } from "@/components/ui/weather-chip";
import type { Img } from "@/lib/placeholder-images";

/**
 * The signature moment (DESIGN_SYSTEM §1): full-viewport photo (video slot ready for real footage), dark gradient,
 * eyebrow + large light serif headline, a scroll cue, and the booking bar floating over the bottom edge.
 * From 768px a GSAP scroll scrub eases the photo to 1.06. Everything is visible without JS and with reduced motion.
 */
const HERO_SCRUB_MEDIA = "(min-width: 768px)";

function heroScene({ gsap, root, mm }: GsapSceneContext) {
  // Desktop/tablet scroll scrub only (GsapSection media query): phones never download GSAP. The headline (LCP element)
  // never animates.
  const q = gsap.utils.selector(root);
  mm.add(HERO_SCRUB_MEDIA, () => {
    gsap.to(q("[data-hero-media]"), {
      scale: 1.06,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });
  });
}

export function HomeHero({
  title,
  lead,
  image,
  rooms,
}: {
  title: string;
  lead: string;
  image: Img;
  /** Room types for the booking bar's Room picker (the flow starts with the room). */
  rooms: { slug: string; name: string }[];
}) {
  const t = useTranslations("home");
  const ui = useTranslations("ui");

  return (
    <GsapSection scene={heroScene} media={HERO_SCRUB_MEDIA} className="-mt-(--header-h)" aria-labelledby="home-title">
      <div className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <div data-hero-media className="absolute inset-0 -z-20 will-change-transform">
          <Image
            src={image.url}
            alt={image.alt}
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        </div>
        {/* Legibility: dark from the bottom and a light veil at the top under the transparent header. */}
        <div aria-hidden className="from-shade/80 via-shade/30 to-shade/35 absolute inset-0 -z-10 bg-linear-to-t" />

        <div className="container-site on-photo flex flex-col items-center gap-6 pt-(--header-h) pb-24 text-center md:pb-40">
          {/* Space reserved: the chip appears after a network call and must not push the headline down (CLS). */}
          <div className="min-h-9">
            <WeatherChip tone="photo" format={({ temp, kind }) => ui("weather.line", { temp, kind })} />
          </div>
          <p className="eyebrow text-on-photo/90">{t("heroEyebrow")}</p>
          <h1 id="home-title" className="text-display text-on-photo max-w-3xl font-light">
            <span className="block">{title}</span>
          </h1>
          <p className="text-lead measure text-on-photo/90 font-light">{lead}</p>
        </div>

        {/* Scroll cue: a thin line that slowly draws downward (static with reduced motion). */}
        <div
          aria-hidden
          className="text-on-photo/80 absolute start-1/2 bottom-6 hidden -translate-x-1/2 flex-col items-center gap-3 md:bottom-28 md:flex rtl:translate-x-1/2"
        >
          <span className="eyebrow text-[0.625rem]">{t("scroll")}</span>
          <span className="bg-on-photo/30 relative h-12 w-px overflow-hidden">
            <span className="bg-on-photo absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.4s_var(--ease-mist)_infinite]" />
          </span>
        </div>
      </div>

      {/* Floating booking bar: overlaps the photo's bottom edge from 768px; sits under it on phones. */}
      <div className="container-site relative z-10 md:-mt-12">
        <div data-hero-bar className="animate-[settle-up_900ms_var(--ease-mist)_300ms_backwards]">
          <BookingBar
            onPhoto
            rooms={rooms}
            className="max-md:border-line max-md:-mx-1 max-md:mt-4 max-md:border max-md:shadow-none"
          />
        </div>
      </div>
    </GsapSection>
  );
}
