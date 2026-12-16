"use client";

import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSun, Snowflake, Sun, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchIlamWeather, type WeatherKind } from "@/lib/weather";
import { cn } from "@/lib/utils";

const icons: Record<WeatherKind, LucideIcon> = {
  clear: Sun,
  partly: CloudSun,
  cloudy: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  snow: Snowflake,
  storm: CloudLightning,
};

const CACHE_KEY = "ylm-weather";
const TTL_MS = 30 * 60 * 1000;

/**
 * "14°C in Ilam · Misty" — live from Open-Meteo, cached 30 min per tab. Renders nothing until data arrives
 * and nothing at all on failure (never an error state for a nice-to-have).
 */
export function WeatherChip({
  format,
  tone = "light",
  className,
}: {
  /** e.g. ({temp, kind}) => `${temp}°C in Ilam · Misty` (translated) */
  format: (w: { temp: number; kind: WeatherKind }) => string;
  tone?: "light" | "photo";
  className?: string;
}) {
  const [data, setData] = useState<{ tempC: number; kind: WeatherKind } | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw) as { at: number; tempC: number; kind: WeatherKind };
        if (Date.now() - cached.at < TTL_MS) {
          setData({ tempC: cached.tempC, kind: cached.kind });
          return;
        }
      }
    } catch {
      /* storage unavailable: just fetch */
    }
    const ac = new AbortController();
    void fetchIlamWeather(fetch, ac.signal).then((w) => {
      if (!w) return;
      setData(w);
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), ...w }));
      } catch {
        /* ignore */
      }
    });
    return () => {
      ac.abort();
    };
  }, []);

  if (!data) return null;
  const Glyph = icons[data.kind];
  return (
    <p
      className={cn(
        "text-caption inline-flex min-h-9 items-center gap-2 px-3 tracking-wide",
        tone === "photo" ? "on-photo border-on-photo/40 border" : "border-line text-muted border",
        className,
      )}
    >
      <Glyph aria-hidden className="size-4" strokeWidth={1.25} />
      {format({ temp: data.tempC, kind: data.kind })}
    </p>
  );
}
