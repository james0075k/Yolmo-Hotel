import "server-only";
import createClient from "openapi-fetch";
import { serverEnv } from "@/lib/server-env";
import { publicEnv } from "@/lib/env";
import { withRoomPhotos } from "@/lib/rooms/photos";
import previewSnapshot from "@/lib/rooms/preview-snapshot.json";
import { apiOrigin } from "./client";
import type { components, paths } from "./schema";

/*
 * Server-side data loaders for public pages (Server Components).
 * - ISR: each response is cached by Next with tags that match the backend's cache-bust tags
 *   (rooms, experiences, faqs, content:<page>, posts, reviews, settings). An admin edit → backend POSTs
 *   /api/revalidate with those tags → affected pages re-render.
 * - Resilient: if the API is unreachable (CI build, API restart) a loader returns null and the page shows a calm
 *   fallback instead of failing the build. release.sh revalidates every tag right after a deploy.
 */

export type Schemas = components["schemas"];
export type Locale = "en" | "ne";

const REVALIDATE_SECONDS = 300;

function client(tags: string[]) {
  return createClient<paths>({
    baseUrl: apiOrigin(serverEnv().API_INTERNAL_URL),
    fetch: (request: Request) => fetch(request, { next: { revalidate: REVALIDATE_SECONDS, tags } }),
  });
}

/** Run a request; null on network errors or non-2xx (404 included — callers decide notFound()). */
async function load<T>(fn: () => Promise<{ data?: T; error?: unknown; response: Response }>): Promise<T | null> {
  try {
    const { data, response } = await fn();
    return response.ok && data !== undefined ? data : null;
  } catch {
    return null;
  }
}

type RoomList = Schemas["RoomType"][];
interface RoomSnapshot {
  list: { data: RoomList };
  rooms: Partial<Record<string, Schemas["RoomType"]>>;
}

/**
 * Vercel client preview only (NEXT_PUBLIC_ENV=preview): it has no API yet, so when the API can't be reached the
 * room pages read a snapshot of the seeded catalogue (scripts/snapshot-rooms.mjs). Staging and production never
 * use it, so they can't show stale prices. Booking still needs the real API.
 */
export function previewRooms(locale: Locale, env = publicEnv.NEXT_PUBLIC_ENV): RoomSnapshot | null {
  if (env !== "preview") return null;
  return (previewSnapshot as unknown as Record<Locale, RoomSnapshot>)[locale];
}

export const api = {
  // Rooms without photos in /admin fall back to the built-in photos (lib/rooms/photos.ts), everywhere at once.
  rooms: async (locale: Locale) => {
    const res =
      (await load(() => client(["rooms"]).GET("/v1/rooms", { params: { query: { locale } } }))) ??
      previewRooms(locale)?.list ??
      null;
    return res && { ...res, data: res.data.map((r) => withRoomPhotos(r, locale)) };
  },
  room: async (slug: string, locale: Locale) => {
    const res =
      (await load(() =>
        client(["rooms"]).GET("/v1/rooms/{slug}", { params: { path: { slug }, query: { locale } } }),
      )) ??
      previewRooms(locale)?.rooms[slug] ??
      null;
    return res && withRoomPhotos(res, locale);
  },
  experiences: (locale: Locale, category?: Schemas["Experience"]["category"]) =>
    load(() =>
      client(["experiences"]).GET("/v1/experiences", {
        params: { query: { locale, ...(category ? { category } : {}) } },
      }),
    ),
  experience: (slug: string, locale: Locale) =>
    load(() =>
      client(["experiences"]).GET("/v1/experiences/{slug}", { params: { path: { slug }, query: { locale } } }),
    ),
  faqs: (locale: Locale, category?: string) =>
    load(() => client(["faqs"]).GET("/v1/faqs", { params: { query: { locale, ...(category ? { category } : {}) } } })),
  content: (page: string, locale: Locale) =>
    load(() =>
      client([`content:${page}`]).GET("/v1/content/{page}", { params: { path: { page }, query: { locale } } }),
    ),
  posts: (locale: Locale, limit = 12, cursor?: string) =>
    load(() =>
      client(["posts"]).GET("/v1/posts", { params: { query: { locale, limit, ...(cursor ? { cursor } : {}) } } }),
    ),
  post: (slug: string, locale: Locale) =>
    load(() => client(["posts"]).GET("/v1/posts/{slug}", { params: { path: { slug }, query: { locale } } })),
  reviews: (limit = 6) => load(() => client(["reviews"]).GET("/v1/reviews", { params: { query: { limit } } })),
  reviewSummary: () => load(() => client(["reviews"]).GET("/v1/reviews/summary")),
  settings: () => load(() => client(["settings"]).GET("/v1/settings/public")),
  sitemap: () => load(() => client(["rooms", "experiences", "posts", "content"]).GET("/v1/sitemap")),
};

/** Text block from /content/:page, or the fallback when the block isn't set yet. */
export function block(page: Schemas["ContentPage"] | null, key: string, fallback: string): string {
  const v = page?.blocks[key];
  return typeof v === "string" && v.trim() ? v : fallback;
}
