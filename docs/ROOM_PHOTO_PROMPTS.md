# Room photo prompts (Google Stitch / Gemini / Imagen)

Prompts for placeholder photos of the nine room types. Three shots per room:
**A** the whole room (cover photo), **B** a close-up of the decor, **C** the bathroom or the view.

## How to use
1. Paste the **style block** first, then the room prompt. If the tool has a negative-prompt box, use the negative
   block there. If it doesn't, add it to the end as "Avoid: …".
2. Generate at **16:9, at least 2400 × 1350 px**. The site crops to 16:9, 4:3 and 3:2, so keep the bed and main
   decor in the middle 70% of the frame.
3. Save as WebP or JPG and name them `<slug>-a.webp`, `<slug>-b.webp` and `<slug>-c.webp`
   (e.g. `patan-room-a.webp`).
4. Upload in **/admin → Media**. Add alt text, e.g. "Patan room: king bed under a carved timber niche with a bronze
   figure". Then attach them in **/admin → Rooms → Photos of …**. Put the A shot first, because it becomes the cover.
5. Keep all nine rooms in the same light and lens so the set looks like one hotel.

> **Honesty note:** these are AI renderings, not the hotel. Use them for the client preview, or label them
> "Illustrative". Replace them with real photographs of the finished rooms before launch. Guests book on what they
> see, so a room that doesn't match its photos creates complaints and refunds.

## Style block (paste first, every time)
```
Photorealistic interior photograph of a guest room in a calm three-star boutique hotel in the hills of Ilam, eastern Nepal. Real, lived-in proportions, not a luxury resort: a modest room with good taste. Soft natural daylight from a large window, late-morning light, gentle shadows, no harsh flash. Shot at eye level on a full-frame camera, 24mm lens, straight verticals, editorial architecture-magazine style, true-to-life colour, subtle film grain. White or limewashed walls, natural materials, crisp white bed linen, uncluttered. Through the window: green terraced tea gardens and misty hills.
```

## Negative block
```
people, faces, hands, text, letters, signage, logos, watermark, frames with writing, neon, LED strips, gold everywhere, glossy marble, chandeliers, TV turned on, cluttered, oversaturated, HDR look, fisheye, warped lines, extra beds, duplicate furniture, cartoon, illustration, 3D render look, CGI
```

---

## 1. Ilam room · `ilam-room` · 24 m², queen or twin, tea garden view
**A — room**
```
The Ilam room. Queen bed with a headboard of woven bamboo strips, cushions and a folded throw in hand-loomed Limbu dhaka cloth (geometric red, black and white weave, used sparingly). Doko bamboo basket pendant lamps either side of the bed. An old wooden tea chest with faded stencilled lettering used as a side table, a clay pot of loose green tea on it. Two framed black-and-white photographs of tea pickers on the wall. Soft greens and natural fibres. Large window full of rolling tea-garden rows.
```
**B — detail**
```
Close-up still life on the wooden tea chest by the window: a small clay teapot and two cups of pale golden first-flush tea, a bamboo tray, a corner of the Limbu dhaka throw. Tea garden softly out of focus beyond the glass. Shallow depth of field, 50mm.
```
**C — view**
```
View from inside the Ilam room towards the window: a simple bamboo chair and a woven jute rug in the foreground, the window opening onto layered tea-garden terraces with morning mist in the valley.
```

## 2. Patan room · `patan-room` · 24 m², queen or twin, hill view
**A — room**
```
The Patan room, inspired by Patan Durbar Square, the city of fine arts. Queen bed against a wall with a carved dark-timber niche shaped like a Newar temple doorway, holding one small hand-cast bronze figure. Stone-topped side tables in grey-green stone echoing old stone water spouts. Dark timber, aged bronze and stone against white limewashed walls. Two framed prints of Patan Durbar Square and the Krishna Mandir stone temple. Warm, low bedside light mixing with daylight. Window onto green hills.
```
**B — detail**
```
Close-up of the carved timber niche: intricate Newar woodcarving around the opening, a small lost-wax cast bronze figure with a warm patina inside, a brass oil lamp below it. Soft side light picks out the carving. 50mm, shallow depth of field.
```
**C — bathroom**
```
Compact, clean hotel bathroom in the Patan room: walk-in rain shower behind clear glass, grey stone-look tiles, a small brass spout tap over a round stone basin, white towels, a dark timber shelf with a bronze soap dish. Natural light from a high window.
```

## 3. Kathmandu room · `kathmandu-room` · 26 m², king or twin, hill view
**A — room**
```
The Kathmandu room, inspired by the old city of Kathmandu. King bed framed by a carved wooden lattice screen (Newar tikijhya window pattern) behind the headboard. Brass panas lamp glowing on a small writing desk. Hand-knotted wool rug in muted indigo and rust on a timber floor. Two framed prints of Kathmandu Durbar Square and Boudhanath stupa. Warm timber and brass, white walls. Window onto green hills.
```
**B — detail**
```
Close-up of the brass panas lamp lit on the timber writing desk, the carved lattice screen softly behind it casting patterned shadows on the wall. A notebook and a cup of tea beside the lamp. 50mm, evening-warm light.
```
**C — view**
```
The Kathmandu room seen from the bed towards the window: the desk and a wooden chair, the hand-knotted rug, and green Ilam hills through the window with soft cloud.
```

## 4. Bhaktapur room · `bhaktapur-room` · 26 m², king or twin, tea garden view
**A — room**
```
The Bhaktapur room, inspired by Bhaktapur's Potters' Square and the peacock window. King bed with a dark timber headboard carved with a peacock motif. Terracotta table lamps and earthenware vases. Cushions in haku patasi black cloth with a red border. Earth tones: clay, terracotta, dark wood, with a single line of black and red. White walls. Window onto tea-garden terraces.
```
**B — detail**
```
Close-up of a hand-thrown terracotta tea set on a low wooden tray: small unglazed clay cups and a clay pot, steam rising, a black-and-red haku patasi cushion beside it. Warm daylight. 50mm.
```
**C — detail 2**
```
Close-up of the carved peacock motif in the dark timber headboard, fine Newar woodcarving, soft daylight raking across the surface, white linen in the foreground.
```

## 5. Dhanusha deluxe room · `dhanusha-deluxe-room` · 32 m², king, balcony, hill view
**A — room**
```
The Dhanusha deluxe room, inspired by Janakpur and Mithila art. King bed under a large wall-sized Mithila painting (fine black linework with red, yellow and indigo: fish, lotus, peacocks, sun). Bed linen hand-printed with small fish and lotus motifs. Sikki golden grass-woven tray and baskets. A seating corner with two chairs. Doors open to a private balcony with two chairs and green hills beyond. White walls so the painting is the one strong colour.
```
**B — detail**
```
Close-up of a section of the Mithila wall painting: detailed fish and lotus forms in fine black line with natural red and yellow pigment on a lime-washed wall, a golden sikki-grass basket on the shelf below. 50mm.
```
**C — balcony**
```
The private balcony of the Dhanusha deluxe room: two simple wooden chairs, a small table with two cups of tea, green terraced hills and morning mist beyond the railing.
```

## 6. Chitwan deluxe room · `chitwan-deluxe-room` · 32 m², king or twin, balcony, tea garden view
**A — room**
```
The Chitwan deluxe room, inspired by Tharu village homes in Chitwan. One wall in smooth off-white lime plaster with Tharu relief patterns pressed into it (geometric bands, stylised birds and animals). Solid sal-wood king bed and a matching writing desk. Grass-woven baskets and a jute floor mat. A framed charcoal drawing of a one-horned rhino. Earthy, calm, natural. Window and balcony door onto tea gardens.
```
**B — detail**
```
Close-up of the Tharu relief wall: raised lime-plaster patterns of birds, deer and geometric borders, soft raking daylight showing the texture, a grass-woven basket on the floor below. 50mm.
```
**C — view**
```
From the sal-wood writing desk looking out of the open balcony door: a chair, a jute mat, and tea-garden terraces fading into blue hills.
```

## 7. Kaski deluxe room · `kaski-deluxe-room` · 34 m², king, balcony, Kanchenjunga view
**A — room**
```
The Kaski deluxe room, inspired by Pokhara, Phewa Lake and Gurung villages. King bed with throws of natural allo (Himalayan nettle) cloth in oatmeal and grey. Pale ash-wood furniture. A painted wooden doonga boat paddle mounted on the wall. Light, airy, Scandinavian-calm with Nepali craft. East-facing glass doors onto a private balcony with snow peaks of Kanchenjunga far on the horizon above green hills, clear morning light.
```
**B — detail**
```
Close-up of a hand-woven allo nettle throw folded on the end of the bed: coarse natural fibre texture, oatmeal and charcoal stripes, pale ash wood bench beneath. Soft daylight. 50mm.
```
**C — view**
```
Sunrise from the Kaski deluxe balcony: two chairs, a blanket over one, and the distant snow-covered Kanchenjunga range glowing pink above layers of misty green hills.
```

## 8. Mustang suite · `mustang-suite` · 45 m², king + sofa bed, sitting room, Kanchenjunga view
**A — room**
```
The Mustang suite, inspired by Upper Mustang and the walled city of Lo Manthang. A bedroom and open sitting room. Hand-knotted Tibetan carpets on a timber floor. Low painted chokse tables in the sitting area. Juniper-wood shelves and a black cast-iron wood-burning stove. A single band of ochre and grey painted along the white walls, after the monasteries of Lo Manthang. King bed, a sofa that converts to a bed. Large windows with distant snow peaks.
```
**B — detail**
```
Close-up of a hand-painted Tibetan chokse table in the sitting room: carved and painted panels in muted red, green and ochre, a brass butter-tea pot and two cups on top, a Tibetan carpet edge below. 50mm.
```
**C — sitting room**
```
The Mustang suite sitting room in the evening: the wood-burning stove lit, a low sofa with wool cushions, Tibetan carpet, juniper shelves with a few books, the ochre-and-grey band on the wall, blue dusk over the mountains through the window.
```

## 9. Solukhumbu suite · `solukhumbu-suite` · 52 m², king + sofa bed, fireplace, bathtub, Kanchenjunga view
**A — room**
```
The Solukhumbu suite, inspired by Sherpa homes in the Everest region. Spacious bedroom with a king bed under thick yak-wool blankets, a Sherpa carpet, and an open fireplace. Polished copper and brass pots on a timber shelf like a Sherpa kitchen. Cushions in prayer-flag colours (blue, white, red, green, yellow) used only on cushions, not on the walls. Warm dark timber, white walls. Wide windows and balcony doors with snow peaks of Kanchenjunga.
```
**B — bathroom**
```
The Solukhumbu suite bathroom: a deep freestanding white bathtub beneath a large window looking out to snow peaks, timber floor, a copper bucket and folded white towels, a small stool with a cup of tea. Soft daylight.
```
**C — fireplace**
```
Evening in the Solukhumbu suite: the fireplace lit, a yak-wool blanket over an armchair, copper pots glowing on the shelf, prayer-flag coloured cushions on the sofa, last light on the mountains outside.
```
