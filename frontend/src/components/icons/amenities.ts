import {
  Armchair,
  Bath,
  BedDouble,
  Bike,
  Car,
  ConciergeBell,
  Croissant,
  CupSoda,
  Droplets,
  Fence,
  Flame,
  Footprints,
  Heater,
  Laptop,
  Lock,
  Moon,
  Mountain,
  MountainSnow,
  Phone,
  Refrigerator,
  Shirt,
  ShowerHead,
  SquareParking,
  Trees,
  Tv,
  Wifi,
  Wind,
  type LucideIcon,
} from "lucide-react";

/**
 * The ONLY place amenities get icons. Keys match the backend `RoomType.amenities[]` strings (Phase 3).
 * Labels are translated via messages `amenities.<key>`.
 */
export const amenityIcons = {
  wifi: Wifi,
  mountainView: Mountain,
  kanchenjungaView: MountainSnow,
  gardenView: Trees,
  balcony: Fence,
  teaKettle: CupSoda,
  breakfast: Croissant,
  heater: Heater,
  fireplace: Flame,
  bathtub: Bath,
  rainShower: ShowerHead,
  kingBed: BedDouble,
  workDesk: Laptop,
  tv: Tv,
  roomService: ConciergeBell,
  parking: SquareParking,
  airportTransfer: Car,
  bicycles: Bike,
  hairDryer: Wind,
  toiletries: Droplets,
  slippers: Footprints,
  wardrobe: Shirt,
  safe: Lock,
  minibar: Refrigerator,
  phone: Phone,
  seatingArea: Armchair,
  blackout: Moon,
} as const satisfies Record<string, LucideIcon>;

export type AmenityKey = keyof typeof amenityIcons;

export function isAmenityKey(key: string): key is AmenityKey {
  return key in amenityIcons;
}

/** Room page: amenities shown in these groups, in this order. Labels: messages `room.groups.<group>`. */
export const amenityGroups = {
  view: ["kanchenjungaView", "mountainView", "gardenView", "balcony"],
  sleep: ["kingBed", "blackout", "heater", "fireplace"],
  bath: ["rainShower", "bathtub", "hairDryer", "toiletries", "slippers"],
  refresh: ["teaKettle", "minibar", "breakfast", "roomService"],
  connect: ["wifi", "tv", "workDesk", "phone"],
  comfort: ["seatingArea", "wardrobe", "safe"],
  services: ["parking", "airportTransfer", "bicycles"],
} as const satisfies Record<string, readonly AmenityKey[]>;

export type AmenityGroup = keyof typeof amenityGroups;

/** The room's amenities sorted into groups; empty groups are left out. Unknown keys are ignored. */
export function groupAmenities(keys: readonly string[]): { group: AmenityGroup; keys: AmenityKey[] }[] {
  const have = new Set(keys.filter(isAmenityKey));
  return (Object.keys(amenityGroups) as AmenityGroup[])
    .map((group) => ({ group, keys: amenityGroups[group].filter((k: AmenityKey) => have.has(k)) }))
    .filter((g) => g.keys.length > 0);
}
