/*
 * The nine room types. Each one is named after a well-known district of Nepal and dressed in that district's
 * craft and culture (client brief, 2026-12-23). Sizes, prices, room counts and decor details are PROPOSALS for a
 * three-star boutique hotel in Ilam. The owner confirms them in /admin before launch (docs/OPEN_QUESTIONS.md).
 *
 * `description` is plain text that staff can edit in /admin. The room page reads it as:
 *   paragraph 1                 → the district story
 *   paragraph 2                 → how the room is dressed
 *   lines starting with "- "    → the list of decor details
 * Blank lines separate paragraphs.
 *
 * Money is in paisa (NPR 1 = 100 paisa), before 13% VAT and 10% service charge.
 */

const L = (en: string, ne?: string) => (ne ? { en, ne } : { en });

const STANDARD = ["wifi", "tv", "teaKettle", "heater", "rainShower", "hairDryer", "toiletries", "wardrobe", "phone"];
const DELUXE = [...STANDARD, "balcony", "seatingArea", "workDesk", "minibar", "safe", "slippers"];
const SUITE = [...DELUXE, "bathtub", "fireplace", "blackout", "roomService"];

export interface SeedRoomType {
  slug: string;
  name: { en: string; ne?: string };
  summary: { en: string; ne?: string };
  description: { en: string; ne?: string };
  sizeM2: number;
  maxAdults: number;
  maxChildren: number;
  bedType: string;
  view: string;
  amenities: string[];
  baseRatePaisa: number;
  sortOrder: number;
  /** Room numbers: first digit is the floor. */
  rooms: string[];
}

export const ROOM_TYPES: SeedRoomType[] = [
  {
    slug: "ilam-room",
    name: L("Ilam room", "इलाम कोठा"),
    summary: L(
      "Our home district: tea-garden views, bamboo craft and Limbu dhaka weaves.",
      "हाम्रो आफ्नै जिल्ला: चिया बगानको दृश्य, बाँसका सामान र लिम्बू ढाका।",
    ),
    description: L(
      [
        "Ilam is where you are waking up. Tea bushes cover the hills from Kanyam to Fikkal, and Limbu, Rai and Lepcha families have farmed these slopes for generations. This room is our thank-you to the district that grows our tea.",
        "Soft greens and natural fibres. The headboard is woven bamboo, the cushions are Limbu dhaka cloth, and a wooden tea chest sits by the window with a pot of first-flush Ilam tea.",
        "- Woven bamboo headboard and doko basket lamps",
        "- Hand-loomed Limbu dhaka cushions and throw",
        "- An old tea chest used as a side table",
        "- Framed black-and-white photographs of Ilam's tea pickers",
      ].join("\n\n"),
    ),
    sizeM2: 24,
    maxAdults: 2,
    maxChildren: 1,
    bedType: "Queen or twin",
    view: "Tea garden",
    amenities: [...STANDARD, "gardenView"],
    baseRatePaisa: 450_000,
    sortOrder: 1,
    rooms: ["101", "102", "103"],
  },
  {
    slug: "patan-room",
    name: L("Patan room", "पाटन कोठा"),
    summary: L(
      "The city of fine arts: hand-cast bronze, carved stone and Durbar Square.",
      "कलाको शहर: हातले ढालेका मूर्ति, कुँदिएका ढुङ्गा र दरबार क्षेत्र।",
    ),
    description: L(
      [
        "Patan, the old heart of Lalitpur, is called the city of fine arts. Its metalworkers still cast bronze by the lost-wax method, and its Durbar Square is lined with stone temples like the Krishna Mandir and old stone water spouts.",
        "Bronze, stone and dark timber. A hand-cast bronze figure stands in a carved niche, the side tables are dressed in stone, and the light is warm and low like an evening in the square.",
        "- A hand-cast bronze figure from a Patan workshop",
        "- A carved timber niche framed like a temple doorway",
        "- Stone-topped side tables after the old water spouts",
        "- Prints of Patan Durbar Square and the Krishna Mandir",
      ].join("\n\n"),
    ),
    sizeM2: 24,
    maxAdults: 2,
    maxChildren: 1,
    bedType: "Queen or twin",
    view: "Hills",
    amenities: [...STANDARD, "mountainView"],
    baseRatePaisa: 450_000,
    sortOrder: 2,
    rooms: ["104", "105"],
  },
  {
    slug: "kathmandu-room",
    name: L("Kathmandu room", "काठमाडौं कोठा"),
    summary: L(
      "Carved Newar windows, brass lamps and the old city's courtyards.",
      "नेवारी काठको झ्याल, पित्तलका पानस र पुरानो शहरका चोकहरू।",
    ),
    description: L(
      [
        "Kathmandu grew around temple squares, stupas and hidden courtyards. Newar carpenters gave the valley its carved wooden windows, and the city still lights its brass lamps every evening.",
        "Warm timber and brass. A carved lattice screen frames the bed, a panas lamp glows on the desk, and the rug is hand-knotted in the valley.",
        "- Carved wooden lattice (tikijhya) screen behind the bed",
        "- Brass panas oil lamp, wired for safe electric light",
        "- Hand-knotted valley rug",
        "- Prints of Kathmandu Durbar Square and Boudhanath",
      ].join("\n\n"),
    ),
    sizeM2: 26,
    maxAdults: 2,
    maxChildren: 1,
    bedType: "King or twin",
    view: "Hills",
    amenities: [...STANDARD, "workDesk", "mountainView"],
    baseRatePaisa: 500_000,
    sortOrder: 3,
    rooms: ["201", "202", "203"],
  },
  {
    slug: "bhaktapur-room",
    name: L("Bhaktapur room", "भक्तपुर कोठा"),
    summary: L(
      "Potters' Square clay, the peacock window and haku patasi black and red.",
      "कुमाले टोलको माटो, मयूर झ्याल र हाकु पटासी।",
    ),
    description: L(
      [
        "Bhaktapur is the valley's best-kept old town: the five-storey Nyatapola temple, the famous peacock window and Potters' Square, where clay is still thrown on hand-turned wheels.",
        "Earth tones with a line of black and red, the colours of the haku patasi sari worn at Bhaktapur festivals. The pottery in the room comes from Potters' Square.",
        "- Terracotta lamps and vases from Potters' Square",
        "- A peacock motif carved into the headboard",
        "- Haku patasi black-and-red cushions",
        "- A small clay cup set for tea in the room",
      ].join("\n\n"),
    ),
    sizeM2: 26,
    maxAdults: 2,
    maxChildren: 1,
    bedType: "King or twin",
    view: "Tea garden",
    amenities: [...STANDARD, "workDesk", "gardenView"],
    baseRatePaisa: 500_000,
    sortOrder: 4,
    rooms: ["204", "205"],
  },
  {
    slug: "dhanusha-deluxe-room",
    name: L("Dhanusha deluxe room", "धनुषा डिलक्स कोठा"),
    summary: L(
      "Mithila painting from Janakpur on every wall, with a balcony over the hills.",
      "जनकपुरको मिथिला चित्रकला, पहाड हेर्ने बार्दलीसहित।",
    ),
    description: L(
      [
        "Dhanusha is the home of Janakpur, the city of the Janaki Mandir and the heart of Mithila. Women here have painted fish, peacocks and lotus flowers on the walls of their homes for centuries.",
        "The brightest room we have. One wall carries a Mithila painting made for the room by women artists from Janakpur, and the rest stays white so it can sing.",
        "- A wall-sized Mithila painting by Janakpur artists",
        "- Fish and lotus motifs on hand-printed bed linen",
        "- A sikki grass-woven tray and baskets",
        "- Private balcony with two chairs",
      ].join("\n\n"),
    ),
    sizeM2: 32,
    maxAdults: 2,
    maxChildren: 2,
    bedType: "King",
    view: "Hills",
    amenities: [...DELUXE, "mountainView"],
    baseRatePaisa: 650_000,
    sortOrder: 5,
    rooms: ["206", "207"],
  },
  {
    slug: "chitwan-deluxe-room",
    name: L("Chitwan deluxe room", "चितवन डिलक्स कोठा"),
    summary: L(
      "Tharu mud-wall patterns, sal wood and a nod to the one-horned rhino.",
      "थारू भित्ते चित्र, सालको काठ र एक सिङ्गे गैंडाको सम्झना।",
    ),
    description: L(
      [
        "Chitwan's sal forests and grasslands are home to the one-horned rhino and the Bengal tiger. The Tharu people have lived here for centuries, decorating their mud-plastered homes with hand-pressed patterns.",
        "Textured lime-plaster walls with Tharu motifs, solid sal-wood furniture and baskets woven from forest grasses.",
        "- Tharu relief patterns pressed into a lime-plaster wall",
        "- Solid sal-wood bed and writing desk",
        "- Grass-woven baskets and a jute floor mat",
        "- A charcoal drawing of a one-horned rhino",
      ].join("\n\n"),
    ),
    sizeM2: 32,
    maxAdults: 2,
    maxChildren: 2,
    bedType: "King or twin",
    view: "Tea garden",
    amenities: [...DELUXE, "gardenView"],
    baseRatePaisa: 650_000,
    sortOrder: 6,
    rooms: ["301", "302"],
  },
  {
    slug: "kaski-deluxe-room",
    name: L("Kaski deluxe room", "कास्की डिलक्स कोठा"),
    summary: L(
      "Gurung allo weaves and Phewa Lake calm, with a balcony facing the morning light.",
      "गुरुङ अल्लोका बुनाइ र फेवा तालको शान्ति, बिहानको घाम पर्ने बार्दलीसहित।",
    ),
    description: L(
      [
        "Kaski holds Pokhara, Phewa Lake and the fishtail peak of Machhapuchhre. Up in its hill villages, Gurung families weave cloth from allo, the Himalayan nettle.",
        "Lake-blue greys, pale wood and allo textiles. The balcony faces east, so the first light reaches the bed.",
        "- Allo (Himalayan nettle) throws woven in Gurung villages",
        "- A painted doonga boat paddle from Phewa Lake",
        "- Pale ash wood furniture",
        "- East-facing private balcony",
      ].join("\n\n"),
    ),
    sizeM2: 34,
    maxAdults: 2,
    maxChildren: 2,
    bedType: "King",
    view: "Kanchenjunga",
    amenities: [...DELUXE, "kanchenjungaView"],
    baseRatePaisa: 700_000,
    sortOrder: 7,
    rooms: ["303", "304"],
  },
  {
    slug: "mustang-suite",
    name: L("Mustang suite", "मुस्ताङ सुइट"),
    summary: L(
      "The walled kingdom of Lo: Tibetan carpets, juniper wood and whitewashed walls.",
      "लो राज्यको सम्झना: तिब्बती गलैंचा, धुपीको काठ र सेता भित्ता।",
    ),
    description: L(
      [
        "Upper Mustang, beyond the Annapurnas, was the kingdom of Lo. Its walled capital, Lo Manthang, still stands among red cliffs, whitewashed homes and monasteries painted in ochre and grey bands.",
        "A suite with a separate sitting room. Whitewashed walls with an ochre band, hand-knotted Tibetan carpets and low painted chokse tables. The wood-burning stove is lit for you on cold evenings.",
        "- Hand-knotted Tibetan carpets",
        "- Painted chokse tables in the sitting room",
        "- Juniper-wood shelves and a wood-burning stove",
        "- Ochre-and-grey bands, after the monasteries of Lo Manthang",
      ].join("\n\n"),
    ),
    sizeM2: 45,
    maxAdults: 3,
    maxChildren: 1,
    bedType: "King and a sofa bed",
    view: "Kanchenjunga",
    amenities: [...SUITE, "kanchenjungaView"],
    baseRatePaisa: 950_000,
    sortOrder: 8,
    rooms: ["305"],
  },
  {
    slug: "solukhumbu-suite",
    name: L("Solukhumbu suite", "सोलुखुम्बु सुइट"),
    summary: L(
      "Sherpa warmth from the Everest region, our largest room with the best mountain view.",
      "सगरमाथा क्षेत्रको शेर्पा न्यानोपन, सबैभन्दा ठूलो र राम्रो हिमाल देखिने कोठा।",
    ),
    description: L(
      [
        "Solukhumbu is the Everest region: Sherpa villages, prayer flags over high passes and the monastery at Tengboche. Every trekker remembers the warmth of a Sherpa kitchen after a cold day.",
        "Our largest suite, at the top of the hotel. Yak-wool throws, Sherpa carpets and copper pots around a fireplace, with a deep tub and a balcony that faces Kanchenjunga on clear mornings.",
        "- Yak-wool blankets and Sherpa carpets",
        "- Copper and brass pots, as in a Sherpa kitchen",
        "- Prayer-flag colours on cushions, not on the walls",
        "- Fireplace, deep bathtub and a balcony facing the peaks",
      ].join("\n\n"),
    ),
    sizeM2: 52,
    maxAdults: 3,
    maxChildren: 2,
    bedType: "King and a sofa bed",
    view: "Kanchenjunga",
    amenities: [...SUITE, "kanchenjungaView"],
    baseRatePaisa: 1_200_000,
    sortOrder: 9,
    rooms: ["306"],
  },
];

/** Retired room types (first-seed placeholders, then Rupandehi, swapped for Patan on 2026-12-23): switched off and their room numbers reused above. */
export const RETIRED_ROOM_TYPE_SLUGS = ["garden-room", "terrace-room", "kanchenjunga-suite", "rupandehi-room"];
