"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { useLenisLock } from "@/hooks/use-lenis-lock";
import { cn } from "@/lib/utils";

// Lightbox code + CSS load only when someone opens a photo.
const Lightbox = dynamic(() => import("./gallery-lightbox"), { ssr: false });

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Photo grid → full-screen lightbox (swipe, keyboard, zoom-free). First image is large. */
export function Gallery({
  images,
  openLabel,
  className,
}: {
  images: GalleryImage[];
  /** e.g. (n) => `Open photo ${n} of 6` */
  openLabel: (n: number, total: number) => string;
  className?: string;
}) {
  const [index, setIndex] = useState(-1);
  useLenisLock(index >= 0);

  return (
    <>
      <ul className={cn("grid grid-cols-3 gap-2 md:grid-cols-5 md:gap-3", className)}>
        {images.map((img, i) => (
          <li key={`${img.src}-${String(i)}`} className={cn(i === 0 && "col-span-3 md:col-span-5")}>
            <button
              type="button"
              onClick={() => {
                setIndex(i);
              }}
              aria-label={`${openLabel(i + 1, images.length)}: ${img.alt}`}
              className={cn(
                "group relative block w-full overflow-hidden",
                i === 0 ? "bg-soft aspect-[4/3] md:aspect-[21/9]" : "bg-soft aspect-[4/3]",
              )}
            >
              <Image
                src={img.src}
                alt=""
                fill
                sizes={i === 0 ? "(min-width: 1280px) 1280px, 100vw" : "(min-width: 768px) 20vw, 33vw"}
                className="zoom-on-hover object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
      {index >= 0 && (
        <Lightbox
          images={images}
          index={index}
          onClose={() => {
            setIndex(-1);
          }}
        />
      )}
    </>
  );
}
