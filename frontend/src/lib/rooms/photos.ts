/*
 * Built-in room photos, served from /public/media/rooms (AI-generated from docs/ROOM_PHOTO_PROMPTS.md, 2026-12-23).
 * They are used only while a room type has no photos in /admin: real uploads from the API always win.
 * Replace them with photographs of the finished rooms before launch (see the honesty note in that doc).
 *
 * Order matters: the first photo is the cover on room cards, the share image and the gallery's first slide.
 */
import type { Img } from "@/lib/placeholder-images";

type Locale = "en" | "ne";

interface Photo {
  file: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
}

const L = 1152; // long edge of the source images
const S = 864; // short edge
const wide = { width: L, height: S };
const tall = { width: S, height: L };

const PHOTOS: Record<string, Photo[]> = {
  "ilam-room": [
    {
      file: "ilam-room-a",
      ...wide,
      alt: {
        en: "Ilam room: bed with a woven bamboo headboard and a Limbu dhaka throw, window over the tea garden",
        ne: "इलाम कोठा: बाँसको सिरानी र लिम्बू ढाका ओढ्ने भएको ओछ्यान, चिया बगानतर्फ झ्याल",
      },
    },
    {
      file: "ilam-room-b",
      ...wide,
      alt: {
        en: "Clay teapot and cups of Ilam tea on an old tea chest by the window",
        ne: "झ्यालछेउको पुरानो चिया बाकसमाथि माटोको चियादानी र इलामे चिया",
      },
    },
    {
      file: "ilam-room-c",
      ...wide,
      alt: {
        en: "Bamboo chair by the Ilam room window, tea terraces and mist outside",
        ne: "इलाम कोठाको झ्यालछेउ बाँसको कुर्सी, बाहिर चिया बगान र हुस्सु",
      },
    },
  ],
  "patan-room": [
    {
      file: "patan-room-a",
      ...wide,
      alt: {
        en: "Patan room: bed beneath a carved timber niche with a bronze figure, prints of Patan Durbar Square",
        ne: "पाटन कोठा: काँसाको मूर्तिसहित कुँदिएको काठको दलान मुनि ओछ्यान, पाटन दरबार क्षेत्रका तस्बिर",
      },
    },
    {
      file: "patan-room-b",
      ...tall,
      alt: {
        en: "Hand-cast bronze figure in a carved Newar timber niche",
        ne: "कुँदिएको नेवारी काठको दलानमा हातले ढालेको काँसाको मूर्ति",
      },
    },
    {
      file: "patan-room-c",
      ...tall,
      alt: {
        en: "Patan room bathroom: stone basin, brass tap and a glass rain shower",
        ne: "पाटन कोठाको बाथरुम: ढुङ्गाको बेसिन, पित्तलको धारा र सिसाले छेकिएको सावर",
      },
    },
  ],
  "kathmandu-room": [
    {
      file: "kathmandu-room-a",
      ...wide,
      alt: {
        en: "Kathmandu room: bed framed by a carved lattice screen, brass lamp on the desk, valley rug",
        ne: "काठमाडौं कोठा: बुट्टेदार जाली झ्यालले घेरिएको ओछ्यान, टेबलमा पित्तलको पानस, गलैंचा",
      },
    },
    {
      file: "kathmandu-room-b",
      ...tall,
      alt: {
        en: "Lit brass panas lamp beside a carved wooden lattice",
        ne: "बुट्टेदार काठको जालीछेउ बलेको पित्तलको पानस",
      },
    },
    {
      file: "kathmandu-room-c",
      ...wide,
      alt: {
        en: "Writing desk and window in the Kathmandu room, green hills outside",
        ne: "काठमाडौं कोठाको लेख्ने टेबल र झ्याल, बाहिर हरियो पहाड",
      },
    },
  ],
  "bhaktapur-room": [
    {
      file: "bhaktapur-room-a",
      ...wide,
      alt: {
        en: "Bhaktapur room: carved peacock headboard, terracotta lamps and black-and-red cushions",
        ne: "भक्तपुर कोठा: मयूर कुँदिएको सिरानी, माटोका बत्ती र कालो-रातो सिरानी",
      },
    },
    {
      file: "bhaktapur-room-b",
      ...wide,
      alt: {
        en: "Clay tea set on a wooden tray beside a haku patasi cushion",
        ne: "हाकु पटासी सिरानीछेउ काठको ट्रेमा माटोको चिया सेट",
      },
    },
    {
      file: "bhaktapur-room-c",
      ...tall,
      alt: {
        en: "Close-up of the peacock carved into the Bhaktapur room headboard",
        ne: "भक्तपुर कोठाको सिरानीमा कुँदिएको मयूर नजिकबाट",
      },
    },
  ],
  "dhanusha-deluxe-room": [
    {
      file: "dhanusha-deluxe-room-a",
      ...wide,
      alt: {
        en: "Dhanusha deluxe room: wall-sized Mithila painting above the bed, doors open to the balcony",
        ne: "धनुषा डिलक्स कोठा: ओछ्यानमाथि भित्ताभरिको मिथिला चित्र, बार्दलीतर्फ खुला ढोका",
      },
    },
    {
      file: "dhanusha-deluxe-room-b",
      ...tall,
      alt: {
        en: "Fish and lotus detail of the Mithila wall painting",
        ne: "मिथिला भित्तेचित्रमा माछा र कमलको बुट्टा",
      },
    },
    {
      file: "dhanusha-deluxe-room-c",
      ...wide,
      alt: {
        en: "Private balcony with two chairs over the tea-garden hills",
        ne: "चिया बगानका पहाडतर्फ दुई कुर्सीसहितको निजी बार्दली",
      },
    },
  ],
  "chitwan-deluxe-room": [
    {
      file: "chitwan-deluxe-room-a",
      ...wide,
      alt: {
        en: "Chitwan deluxe room: sal-wood bed against a Tharu relief wall, balcony door open",
        ne: "चितवन डिलक्स कोठा: थारु बुट्टे भित्तासँग सालको ओछ्यान, बार्दलीको ढोका खुला",
      },
    },
    {
      file: "chitwan-deluxe-room-b",
      ...tall,
      alt: {
        en: "Tharu relief of birds, deer and fish pressed into the lime-plaster wall",
        ne: "चुनको भित्तामा थारु शैलीका चरा, मृग र माछाका बुट्टा",
      },
    },
    {
      file: "chitwan-deluxe-room-c",
      ...wide,
      alt: {
        en: "Sal-wood desk and the open balcony door in the Chitwan deluxe room",
        ne: "चितवन डिलक्स कोठाको सालको टेबल र खुला बार्दली ढोका",
      },
    },
  ],
};

/** Built-in photos for a room type, or [] if it has none yet. */
export function roomPhotos(slug: string, locale: Locale): Img[] {
  return (PHOTOS[slug] ?? []).map((p) => ({
    url: `/media/rooms/${p.file}.webp`,
    width: p.width,
    height: p.height,
    alt: p.alt[locale],
  }));
}

/** The room as the API sent it, with the built-in photos filled in when staff haven't uploaded any. */
export function withRoomPhotos<T extends { slug: string; images: Img[] }>(room: T, locale: Locale): T {
  if (room.images.length > 0) return room;
  const images = roomPhotos(room.slug, locale);
  return images.length > 0 ? { ...room, images } : room;
}
