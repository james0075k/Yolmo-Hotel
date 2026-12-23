# Landing-page drone shot and tea-lounge 3D scroll: image and video prompts

Prompts for Google Stitch, Gemini (Imagen) and Veo/Flow, for video. They follow the same rules as
`docs/ROOM_PHOTO_PROMPTS.md`.

> **Use a real photo of the hotel if you have one.** The docs don't describe the building, so an AI tool will make
> one up. In Gemini, upload a phone photo of the real hotel and the real lounge as a reference image, and start the
> prompt with "Using the attached photo of the hotel building as reference, …". Without it, the result is a
> stand-in only. Label it "Illustrative" and replace it with real drone footage before launch.

## Where these go on the site

| Asset | Used in | Size to generate |
|---|---|---|
| Drone still, desktop | Home hero, full screen behind the headline (slow zoom on scroll) | 16:9, ≥ 2560 × 1440 |
| Drone still, mobile | Same hero on phones | 9:16, ≥ 1080 × 1920 |
| Drone video (optional) | Hero video slot (muted loop, 8–10 s) | 16:9 1080p, plus a 9:16 version |
| Tea-lounge layers (3) | 3D parallax scroll scene on the home page and /tea-lounge | 16:9, ≥ 2560 × 1440, same framing |
| Tea-lounge dolly video (optional) | Scroll-scrubbed "walk into the lounge" sequence | 16:9 1080p, 5–8 s |

The headline sits on the **left third** of the hero and the booking bar along the **bottom edge**, so keep those
areas calm: sky, mist or soft tea rows, with no strong detail behind the text.

## Shared style block (paste first)

```text
Photorealistic, true-to-life photograph, eastern Nepal hill country, Ilam district. Natural colour, soft and slightly muted, gentle film grain, editorial travel-magazine quality. A calm three-star boutique hotel of local stone, timber and white plaster with a pitched metal or slate roof, modest in scale (three floors), sitting among tea gardens. No luxury-resort clichés.
```

## Negative block

```text
people close to camera, faces, text, signage, logos, watermark, drone shadow, propellers, lens flare, oversaturated green, HDR halo, tilt-shift toy look, fisheye, warped buildings, swimming pool, palm trees, glass skyscrapers, cars in focus, cartoon, CGI, 3D render look
```

---

## 1. Landing page: drone shot

### 1A — Hero still, desktop (16:9)

```text
High aerial drone photograph at sunrise, camera about 120 metres up, angled 30 degrees down. A small boutique hotel of stone and timber sits on a ridge on the right third of the frame, surrounded by curving rows of bright green tea bushes that follow the contour of the hills. Thin morning mist fills the valleys below in soft layers. A narrow road winds up the hill. Far on the horizon, the snow-covered Kanchenjunga range catches pink-gold first light above blue ridgelines. The left third of the frame is open sky and mist, calm and empty. Wide 24mm, deep focus.
```

### 1B — Hero still, mobile (9:16)

```text
Vertical aerial drone photograph at sunrise, looking down at 45 degrees. The boutique hotel of stone and timber in the lower-middle of the frame, tea garden rows curving around it like contour lines. Mist in the valley above it, and the snow peaks of Kanchenjunga small at the top under a pale sky. The upper third is calm sky and mist for the headline. Natural colour, deep focus.
```

### 1C — Top-down detail (optional, for a section break)

```text
Straight top-down drone photograph of Ilam tea gardens: rhythmic curving rows of tea bushes, narrow footpaths between them, a few shade trees, two tea pickers with baskets tiny in the frame. Graphic, almost abstract pattern, soft morning light, natural green.
```

### 1D — Hero video (Veo / Flow, optional)

```text
Slow cinematic drone shot, 8 seconds, at sunrise in Ilam, eastern Nepal. The camera glides forward and rises gently over curving rows of green tea bushes and layers of valley mist, revealing a small stone-and-timber boutique hotel on a ridge, with the snow-capped Kanchenjunga range glowing pink on the horizon. Smooth, steady, no sudden moves, no cuts, natural colour, quiet and calm. The last frame is a still composition that can loop back to the first.
```

Export it muted. The site plays it as a silent loop and shows the still (1A) to anyone who has reduced motion on or
a slow connection.

---

## 2. Tea lounge: 3D scroll effect

There are two ways to get a 3D feel on scroll. **Option A** is lighter and works on cheap phones, so start there.

### Option A — three depth layers (parallax)

Generate the **same scene three times** at the same size and framing. Layers 2 and 3 have a **transparent
background**. If the tool can't do transparency, generate the layer on plain white and remove the background in
Canva or remove.bg. On scroll, the layers move at different speeds, which makes the depth.

#### Layer 1 — background (the room and the view)

```text
Interior photograph of an empty tea lounge in a boutique hotel in Ilam, eastern Nepal, late afternoon. A long wall of tall timber-framed windows looks over terraced tea gardens and misty blue hills. Limewashed white walls, dark timber ceiling beams, a polished stone floor. Warm low sun through the windows. No furniture in the foreground: the front of the room is empty floor. Eye level, 24mm, straight verticals, natural colour.
```

#### Layer 2 — middle (the tasting table), transparent background

```text
Isolated on a transparent background: a long low tea-tasting table of dark solid timber, set for a tasting. A row of six white porcelain tasting cups and lidded brewing bowls, small piles of dry tea leaves on white dishes, a brass kettle, a wooden tray, two cushioned stools. Photographed at eye level from the front, the same perspective as an interior room shot with a 24mm lens. Soft warm side light from the right. Photoreal, clean cut-out edges, no floor, no wall, no shadow outside the object.
```

#### Layer 3 — foreground (close to camera), transparent background

```text
Isolated on a transparent background: the edge of a hanging tea plant branch with fresh green leaves and a single bud, entering the frame from the top left, and a large clay teapot with steam rising, sitting very close to the camera at the bottom right. Shallow depth of field, slightly soft focus, warm side light from the right. Photoreal, clean cut-out edges, everything else transparent.
```

Keep the light coming **from the right** in all three layers, or the stack looks fake.

### Option B — "walk into the lounge" dolly (scroll-scrubbed video)

First make two stills of the same lounge from different distances, then let Veo move between them. Scrolling plays
the video forward and back, like walking in.

#### Start frame

```text
Wide photograph from the doorway of a boutique hotel tea lounge in Ilam, Nepal, late afternoon. Limewashed walls, dark timber beams, tall windows looking over tea gardens and misty hills, a long dark-timber tasting table in the middle with white porcelain tasting cups and a brass kettle. Warm sun from the right. Eye level, 24mm, natural colour, empty of people.
```

#### End frame

```text
The same tea lounge, the same light from the right, now photographed close to the tasting table at seated height: a row of white porcelain tasting cups filled with pale gold, amber and dark teas, dry leaves on small dishes, steam rising from the brass kettle, the window and tea-garden hills soft and out of focus behind. 35mm, shallow depth of field.
```

#### Video prompt (Veo, using the start and end frames)

```text
Smooth, slow camera dolly forward from the doorway of the tea lounge to the tasting table, 6 seconds, steady at eye level and lowering gently to seated height at the end. Steam rises from the kettle, the light and sun direction do not change, nothing else moves. No cuts, no people, no shake. Natural colour, calm.
```

Export at 1080p. I then turn it into a lightweight frame sequence for the scroll scrub. Phones and visitors with
reduced motion get the end frame as a still photo.

---

## After you generate

1. Pick the best result for each item. Check the edges of the transparent layers carefully.
2. Name them `hero-drone-desktop.webp`, `hero-drone-mobile.webp`, `hero-drone.mp4`, `lounge-bg.webp`,
   `lounge-mid.png`, `lounge-front.png` (or `lounge-dolly.mp4`).
3. Send them to me or put them in `frontend/public/media/`, and I'll wire up the hero and the 3D scroll scene.
