#!/usr/bin/env node
/*
 * Saves the public room catalogue (list + every room, en and ne) from a running API into
 * src/lib/rooms/preview-snapshot.json. The Vercel client preview has no API yet, so it shows this snapshot instead
 * (only when NEXT_PUBLIC_ENV=preview and the API is unreachable — see src/lib/api/server.ts).
 * Re-run after changing rooms:   node scripts/snapshot-rooms.mjs [apiBase]   (default http://localhost:4000/v1)
 * Photos are not stored: they come from src/lib/rooms/photos.ts at runtime.
 */
import { writeFileSync } from "node:fs";

const base = (process.argv[2] ?? process.env.API_INTERNAL_URL ?? "http://localhost:4000/v1").replace(/\/$/, "");
const out = new URL("../src/lib/rooms/preview-snapshot.json", import.meta.url);

async function get(path) {
  const res = await fetch(base + path);
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

const snapshot = {};
for (const locale of ["en", "ne"]) {
  const list = await get(`/rooms?locale=${locale}`);
  const rooms = {};
  for (const r of list.data) rooms[r.slug] = { ...(await get(`/rooms/${r.slug}?locale=${locale}`)), images: [] };
  snapshot[locale] = { list: { ...list, data: list.data.map((r) => ({ ...r, images: [] })) }, rooms };
}
writeFileSync(out, JSON.stringify(snapshot, null, 2) + "\n");
console.log(`Saved ${Object.keys(snapshot.en.rooms).length} rooms from ${base}`);
