import { describe, expect, it } from "vitest";
import { bookingSearch } from "@/components/booking/booking-bar";
import { groupAmenities } from "@/components/icons/amenities";
import { parseRoomDescription } from "@/lib/rooms/description";
import { districtOf } from "@/lib/rooms/districts";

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
});
