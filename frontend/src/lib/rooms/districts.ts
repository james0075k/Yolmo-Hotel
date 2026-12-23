/*
 * Every room is named after a district of Nepal. This map adds what the API doesn't carry: the district's name in
 * Devanagari (shown large on the room page, the same in both languages) and its province (translated via messages
 * `room.province.<key>`). A room type staff add later without an entry here simply shows no district line.
 */

export type Province = "koshi" | "madhesh" | "bagmati" | "gandaki" | "lumbini";

export interface District {
  /** District name in Devanagari, e.g. "इलाम". Decorative: screen readers already hear the room name. */
  script: string;
  province: Province;
}

const DISTRICTS: Record<string, District> = {
  ilam: { script: "इलाम", province: "koshi" },
  solukhumbu: { script: "सोलुखुम्बु", province: "koshi" },
  dhanusha: { script: "धनुषा", province: "madhesh" },
  kathmandu: { script: "काठमाडौं", province: "bagmati" },
  bhaktapur: { script: "भक्तपुर", province: "bagmati" },
  chitwan: { script: "चितवन", province: "bagmati" },
  kaski: { script: "कास्की", province: "gandaki" },
  mustang: { script: "मुस्ताङ", province: "gandaki" },
  // Patan is the old city of Lalitpur district; the room uses the name people know.
  patan: { script: "पाटन", province: "bagmati" },
};

/** The district a room is named after: the first word of its slug ("kaski-deluxe-room" → Kaski). */
export function districtOf(slug: string): District | null {
  const key = slug.split("-")[0] ?? "";
  return DISTRICTS[key] ?? null;
}
