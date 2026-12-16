"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { useState } from "react";
import { mapLinks } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "./button";

interface MapEmbedProps {
  /** What the marker points at — from `mapTarget()`: the admin pin, else the hotel's address, else Ilam town. */
  query: string;
  /** Google Maps zoom (admin → Settings → map). */
  zoom?: number;
  /** The hotel's Google Maps place link; "Open in Google Maps" then shows the listing and reviews. */
  placeUrl?: string | null;
  title: string;
  address: string;
  labels: { show: string; open: string; consent: string };
  className?: string;
}

/**
 * Click-to-load Google map: no third-party requests, cookies or 1 MB of JS until the guest asks for it
 * (privacy + Lighthouse). Greyscale, to sit quietly in the monochrome page. "Open in Google Maps" always works
 * without loading anything.
 */
export function MapEmbed({ query, zoom = 15, placeUrl, title, address, labels, className }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const { embed, open: external } = mapLinks({ query, zoom, placeUrl });

  return (
    <div className={cn("border-line bg-soft relative aspect-[4/3] overflow-hidden border md:aspect-[16/9]", className)}>
      {loaded ? (
        <iframe
          title={title}
          src={embed}
          className="absolute inset-0 size-full border-0 contrast-[1.05] grayscale"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-4 p-6 text-center">
          <MapPin aria-hidden className="text-subtle size-7" strokeWidth={1.25} />
          <p className="font-display text-fg text-h4 whitespace-pre-line">{address}</p>
          <p className="text-muted measure text-sm">{labels.consent}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setLoaded(true);
              }}
            >
              {labels.show}
            </Button>
            <a
              href={external}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              {labels.open}
              <ExternalLink aria-hidden className="size-4" strokeWidth={1.25} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
