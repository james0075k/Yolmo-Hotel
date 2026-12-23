import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { bookingSearch } from "@/components/booking/booking-bar";
import { groupAmenities } from "@/components/icons/amenities";
import { parseRoomDescription } from "@/lib/rooms/description";
import { districtOf } from "@/lib/rooms/districts";
import type { Img } from "@/lib/placeholder-images";
import { roomPhotos, withRoomPhotos } from "@/lib/rooms/photos";

describe("room description", () => {
  it("splits story, how the room is dressed and the decor list", () => {
    const d = parseRoomDescription(
      "Mustang was the kingdom of Lo.\n\nWhitewashed walls\nwith an ochre band.\n\n- Tibetan carpets\n- Juniper shelves",
    );
    expect(d).toEqual({
      story: "Mustang was the kingdom of Lo.",
      dressed: ["Whitewashed walls with an ochre band."],
      details: ["Tibetan carpets", "Juniper shelves"],
    });
  });

  it("keeps extra paragraphs, accepts other bullets and Windows line breaks", () => {
    const d = parseRoomDescription("One.\r\n\r\nTwo.\r\n\r\nThree.\r\n• A\r\n* B");
    expect(d.story).toBe("One.");
    expect(d.dressed).toEqual(["Two.", "Three."]);
    expect(d.details).toEqual(["A", "B"]);
  });

  it("hides placeholder text and copes with an empty description", () => {
    expect(parseRoomDescription("[[TODO: room description from the owner]]")).toEqual({
      story: null,
      dressed: [],
      details: [],
    });
    expect(parseRoomDescription("").story).toBeNull();
  });
});

describe("districts", () => {
  it("reads the district from the first word of the slug", () => {
    expect(districtOf("kaski-deluxe-room")).toEqual({ script: "कास्की", province: "gandaki" });
    expect(districtOf("solukhumbu-suite")?.province).toBe("koshi");
  });

  it("returns null for a room staff add without a district", () => {
    expect(districtOf("garden-room")).toBeNull();
  });
});

describe("amenity groups", () => {
  it("groups known keys in a fixed order and drops unknown ones and empty groups", () => {
    expect(groupAmenities(["wifi", "bathtub", "rainShower", "teleporter", "kanchenjungaView"])).toEqual([
      { group: "view", keys: ["kanchenjungaView"] },
      { group: "bath", keys: ["rainShower", "bathtub"] },
      { group: "connect", keys: ["wifi"] },
    ]);
  });
});

describe("booking search from a room page", () => {
  const range = { from: new Date(2027, 0, 10), to: new Date(2027, 0, 12) };

  it("carries the room into /book", () => {
    expect(bookingSearch(range, 2, 1, "mustang-suite")).toBe(
      "checkIn=2027-01-10&checkOut=2027-01-12&adults=2&children=1&room=mustang-suite",
    );
  });

  it("leaves the room out when there is none", () => {
    expect(bookingSearch(range, 2, 0, null)).toBe("checkIn=2027-01-10&checkOut=2027-01-12&adults=2");
  });

  it("carries a room chosen on the landing bar even without dates", () => {
    expect(bookingSearch(undefined, 2, 0, "ilam-room")).toBe("adults=2&room=ilam-room");
  });

  it("drops half a date range", () => {
    expect(bookingSearch({ from: new Date(2027, 0, 10) }, 2, 0, null)).toBe("adults=2");
  });
});

describe("built-in room photos", () => {
  const uploaded = { url: "/uploads/real.webp", alt: "Real photo", width: 1600, height: 1067 };

  it("fills a room without uploads, cover first, with alt text in the page language", () => {
    const room = withRoomPhotos({ slug: "patan-room", images: [] as Img[] }, "ne");
    expect(room.images).toHaveLength(3);
    expect(room.images[0]?.url).toBe("/media/rooms/patan-room-a.webp");
    expect(room.images[0]?.alt).toMatch(/पाटन/);
    expect(roomPhotos("patan-room", "en")[1]).toMatchObject({ width: 864, height: 1152 });
  });

  it("never replaces photos staff uploaded in /admin", () => {
    expect(withRoomPhotos({ slug: "ilam-room", images: [uploaded] }, "en").images).toEqual([uploaded]);
  });

  it("leaves rooms without built-in photos as they are", () => {
    const room = { slug: "mustang-suite", images: [] as Img[] };
    expect(withRoomPhotos(room, "en")).toBe(room);
  });

  it("points only at files that exist in /public", () => {
    const slugs = [
      "ilam-room",
      "patan-room",
      "kathmandu-room",
      "bhaktapur-room",
      "dhanusha-deluxe-room",
      "chitwan-deluxe-room",
    ];
    for (const slug of slugs) {
      const photos = roomPhotos(slug, "en");
      expect(photos, slug).toHaveLength(3);
      for (const p of photos) expect(existsSync(`public${p.url}`), p.url).toBe(true);
    }
  });
});

describe("preview room snapshot", () => {
  it("is used only on the Vercel preview", async () => {
    const { previewRooms } = await import("@/lib/api/server");
    for (const env of ["local", "staging", "production"] as const) expect(previewRooms("en", env)).toBeNull();
    const en = previewRooms("en", "preview");
    expect(en?.list.data.map((r) => r.slug)).toEqual([
      "ilam-room",
      "patan-room",
      "kathmandu-room",
      "bhaktapur-room",
      "dhanusha-deluxe-room",
      "chitwan-deluxe-room",
      "kaski-deluxe-room",
      "mustang-suite",
      "solukhumbu-suite",
    ]);
    expect(en?.rooms["patan-room"]?.description).toMatch(/Lalitpur/);
    expect(previewRooms("ne", "preview")?.rooms["patan-room"]?.name).toBe("पाटन कोठा");
  });
});
