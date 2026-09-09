# BestEco — Seedance 2.0 Asset Prompts

> Based on the `taste-skill` + `redesign-skill` audit of the BestEco website
> (https://github.com/clarkwei-101/besteco-website), these prompts replace or
> complement the existing assets so the site stops looking like a generic
> AI-default landing page.
>
> Brand read: editorial / kinetic-type, dark glassmorphism + serif italics.
> Reference palette: tinted off-black (`#0a0a0a`), single accent green
> (`#6dbd6d`), warm cream highlights. No purple/blue AI gradients.
>
> For each prompt, drop it into Jimeng Seedance 2.0 (https://jimeng.jianying.com/),
> pick the **15s duration**, **720p**, and upload the indicated `@Image1` first-frame
> reference if you have one (or skip the reference and use the text-only version
> at the bottom of each section).

---

## 1. Hero background video (replaces the current CloudFront MP4)

This is the first thing every visitor sees. It must feel **slow, premium, organic** — not a stock footage loop.

### Prompt (text-only, no reference images)

```
Cinematic 15-second ambient loop for a sustainable-packaging brand hero
section. Macro slow-motion of sugarcane bagasse fibers dissolving into
pulp slurry inside a stainless mixing vat. Camera begins on a tight
extreme close-up of wet fibrous strands, then very slowly pulls back
and tilts up to reveal the full vat reflecting warm overhead light.

Time segments:
0–4s: Macro close-up of pale-yellow bagasse fibers swirling in clear
      water. Shallow depth of field, soft warm key light from upper
      left, faint steam rising from the surface.
4–8s: Camera slowly pulls back and rises, revealing more of the vat.
      Fibers catch the light as they tumble. Subtle motion blur on
      the water surface.
8–12s: Wider medium shot — the vat rim comes into frame, a wooden
       ladle enters from the right and stirs once, the surface
       ripples outward in slow concentric circles.
12–15s: Camera settles on a static wide establishing shot of the vat.
        Light catches the pulp. Final frame holds with no camera
        movement — designed to loop seamlessly back into 0s.

Visual style: 2.35:1 widescreen, 24fps cinematic, shallow depth of
field, anamorphic lens flare at frame edges, warm cream highlights,
desaturated muted palette (no neon, no purple). Subtle film grain.
Background music: soft ambient piano + faint water ambience, no vocals.
End card text: none — this is purely a background loop.
```

### Why this works
- Slow camera, no cuts, no characters → premium B2B feel.
- Real product material (sugarcane bagasse) reinforces the brand.
- Designed to loop (returns to the same composition it started on).
- Warm cream + muted palette matches the existing off-black `#0a0a0a` + green accent.

---

## 2. About section background (replaces `public/media/hero/banner1.jpg`)

A still image would also work; this prompt generates a 15s ambient clip that can be posterized into a still.

### Prompt

```
Cinematic 15-second ambient loop for the "About" section background of
a sustainable-packaging brand. Slow aerial drone shot over a vast
modern bio-factory complex surrounded by green rice paddies in
southern China at golden hour.

Time segments:
0–4s: Camera glides forward at low altitude (about 30m AGL), the
      factory's curved white roof dominates the lower third of frame,
      solar-panel arrays visible on the rooftop, soft morning mist
      hovering over the paddies in the background.
4–8s: Camera continues forward and slowly rises, revealing the full
      factory footprint, bamboo windbreak trees along the perimeter,
      and the rice paddy grid stretching to the horizon.
8–12s: Camera banks gently to the right and tilts down 5°, now looking
       back across the factory at the fields. Smoke-free stacks, a few
       delivery trucks parked in an orderly lot.
12–15s: Camera settles on a high wide establishing shot. Holds for the
        final 3 seconds so it can be posterized into a single
        production-still image.

Visual style: golden-hour warm light, soft haze, anamorphic
widescreen 2.35:1, 24fps, very subtle lens flare on the sun, no
people visible (this is a B2B brand site, not lifestyle), film grain.
Background music: soft ambient strings, very low volume, no vocals.
```

### Optional: posterized still
If you'd rather generate a single still image instead of a clip, drop the
duration and append: *"Output a single high-resolution still frame from
the 8-second mark, 4K, 2.35:1, cinematic."*

---

## 3. Certificates section background (replaces `public/media/hero/banner4.jpg`)

Should feel **authoritative, calm, archival** — quality-assurance vibes, not flashy.

### Prompt

```
Cinematic 15-second ambient loop for the "Certificates & Patents"
section background. Extreme close-up macro sequence of stacked
official certification documents on a dark walnut desk.

Time segments:
0–4s: Camera begins on a single embossed certificate with a gold foil
      seal, warm tungsten light raking across the paper from upper
      right, depth of field so tight that only the seal is in focus.
4–8s: Camera slowly racks focus as it dollies left, revealing a second
      certificate peeking out from under the first, then a third —
      ISO, FSC, BRCGS seals visible in succession.
8–12s: A hand wearing a clean white cotton glove enters frame from the
       bottom, carefully lifts the corner of the top certificate,
       pauses, lets it fall back. Suggests human curation and care.
12–15s: Camera pulls back to a wide overhead establishing shot. The
        three certificates rest on the desk surrounded by a small
        brass paperweight and a sprig of fresh bamboo leaves. Final
        frame holds.

Visual style: dark walnut + cream paper + warm gold foil, 2.35:1, 24fps
cinematic, very subtle dust motes catching the light, no neon, no
purple, no glow effects. Film grain. Background music: very faint
analog tape hiss + slow piano note, no vocals, designed to loop
seamlessly.
```

---

## 4. Contact section background (replaces `public/media/hero/banner5.jpg`)

Should feel **welcoming, warm, optimistic** — the last frame visitors see before they fill out the form.

### Prompt

```
Cinematic 15-second ambient loop for the "Contact Us" section
background. Slow lateral dolly across an open-concept sustainable
packaging studio showroom at late afternoon.

Time segments:
0–4s: Camera starts on a sunlit bamboo floor with long shadows from
      floor-to-ceiling windows, a single white molded-pulp chair sits
      in the middle of frame, soft warm light.
4–8s: Camera dollies right at eye level. A long display shelf comes
      into frame holding rows of bagasse containers, bamboo fiber
      trays, and molded pulp tableware — all matte natural colors.
8–12s: Camera continues right, revealing a large potted bamboo plant
       in a terracotta pot. Through the window behind it, green
       paddies stretch to the horizon, slightly out of focus.
12–15s: Camera settles on a wide shot framed by the window. Final
        composition: bamboo plant foreground, paddies mid-ground,
        pale cream sky background. Holds 3 seconds for loop.

Visual style: warm natural light, desaturated matte palette (cream,
sage, terracotta), 2.35:1 widescreen, 24fps cinematic, shallow
depth of field, soft bokeh on window light. Background music: warm
ambient guitar + faint birdsong, no vocals. Film grain.
```

---

## 5. Product hero shots (replace `public/media/products/*.jpg`)

You can generate these as 15s rotating hero shots, then posterize the
8-second mark into individual product stills. The product range is:
cup-lid, cup, plate, board. Run the same prompt four times with the
product name swapped, or upload one product reference and generate
all four.

### Prompt — single-product rotating hero

```
Cinematic 15-second ambient product showcase. A single [PRODUCT]
suspended in mid-air, slowly rotating 360° on a soft cream backdrop.

Time segments:
0–4s: Camera begins on a tight close-up of the [PRODUCT]'s surface
      texture. Soft warm key light from upper left, a single soft
      shadow beneath on the cream backdrop. Shallow depth of field.
4–8s: Camera slowly pulls back while the [PRODUCT] rotates 90°.
      Now visible in 3/4 view. Natural matte material texture
      (bagasse/bamboo fiber) reads clearly.
8–12s: Product continues rotating to full side profile. Camera holds
       at medium close-up. Subtle floor reflection.
12–15s: Camera pulls back further to a wide product hero shot.
        Product centered, soft shadow beneath. Holds for the final
        3 seconds so the frame can be posterized into a clean still.

Visual style: matte natural material, soft cream/off-white backdrop,
warm key light, no harsh reflections, no neon, no gradient
background, 1:1 aspect ratio for square product crops, 24fps, film
grain. No hands, no people, no logos visible. Background music:
none — silent for clean audio reuse.
```

### Substitution table

| Product        | Replace `[PRODUCT]` with |
|----------------|--------------------------|
| Cup lid        | `pale cream molded-pulp cup lid (90mm diameter)` |
| Cup            | `pale cream molded-pulp cup (12oz, 350ml)`       |
| Plate          | `pale cream molded-pulp round plate (10 inch)`   |
| Board (chopping board / serving board) | `bamboo fiber serving board (rectangular, 30cm × 20cm)` |

### Optional first-frame reference
If you want all four products to feel like they came from the same
shoot, upload one rendered hero shot as `@Image1` and add this line
at the top of each prompt:

```
Scene setup references @Image1 for backdrop color, lighting direction,
and shadow softness.
```

---

## 6. Factory image (replaces `public/media/factory/sy_gy.jpg`)

### Prompt (use a still-image mode if available, or posterize a clip)

```
Editorial still photograph for a B2B packaging brand "About" section.
Interior of a modern Chinese molded-pulp factory production line, shot
from a wide eye-level perspective.

Composition: the line recedes from foreground right to background left
in a clean diagonal. In the foreground, a row of freshly pressed
bagasse trays still warm from the mold. In the mid-ground, two
factory workers in white coats and hairnets inspect a finished batch.
In the background, tall stainless steel molding machines with steam
rising softly from the hydraulics.

Lighting: late afternoon natural light from factory windows on the
left wall, supplemented by overhead cool-white LEDs. Warm-cool
contrast.

Palette: stainless steel grey, pale cream product, white coats,
faint green from a small potted plant on a control panel.

Style: editorial documentary photography, slight grain, no people in
sharp focus (mid-ground workers slightly soft), shot at f/2.8 with
24mm equivalent, 3:2 aspect ratio, 4K resolution.

No logos visible on uniforms or machinery.
```

---

## 7. Advantage icons (replace the generic Image/Movie/Lightbulb/Globe icons)

The current `Icons.tsx` uses four generic icons. Recommend replacing
with **four bespoke illustrations** in a consistent line-art style.
Generate each as a still image with a transparent / cream backdrop
and trace / vectorize the result into SVG for production use.

### Shared style block (paste into every prompt)

```
Style: minimalist editorial line illustration, single stroke weight
1.6pt, no fill, soft sage-green stroke (#6dbd6d) on transparent
backdrop, 96×96 px, balanced negative space, no emoji, no
rounded-rectangle frame around the icon, designed to feel hand-drawn
but precise (think New Yorker spot illustration crossed with Notion
icon set).
```

### Per-icon prompts

**7a. Materials icon** (replaces `ImageIcon`)

```
[SHARED STYLE BLOCK]
Subject: a single sugarcane stalk with three intact nodes, leaning
slightly right. Two leaves unfurl at the top, one leaf drapes over
the stalk. A single drop of water slides down the stalk.
```

**7b. Production icon** (replaces `MovieIcon`)

```
[SHARED STYLE BLOCK]
Subject: a stylized side view of a molded-pulp hydraulic press. Two
horizontal steel plates, the upper one pressing down on a flat
tray-shaped mold. Three faint motion lines radiate from the press
point to indicate pressure. A small steam wisp rises from the top
edge.
```

**7c. Innovation icon** (replaces `LightbulbIcon`)

```
[SHARED STYLE BLOCK]
Subject: a single sprouting bamboo shoot emerging from a horizontal
soil line. Three nodes visible on the shoot, two unfurling leaves
at the top. A small circle representing a sun hangs above-right of
the shoot, connected by a single thin ray.
```

**7d. Sustainability icon** (replaces `GlobeIcon`)

```
[SHARED STYLE BLOCK]
Subject: a circular arrow (clockwise) wrapping around a small
sapling. The sapling has a straight stem and four symmetrical
leaves. The arrow has a soft arrowhead at the top.
```

---

## 8. Optional — FAQ illustration (replaces the FAQ heading if you want visual texture)

### Prompt

```
Editorial spot illustration for a B2B FAQ section header. A simple
folded paper letter, slightly opened, with three small lines
indicating text. A single leaf rests on top of the letter. Soft
shadow beneath. Sage-green stroke (#6dbd6d) on transparent backdrop.
Minimalist line art, 1.6pt stroke, no fill, 240×180 px.
```

---

## Quick reference — duration / aspect / style for every prompt

| Asset                  | Duration | Aspect | Output use            |
|------------------------|----------|--------|-----------------------|
| Hero video             | 15s      | 2.35:1 | Looping MP4 background|
| About background       | 15s      | 2.35:1 | Looping MP4 + poster  |
| Certificates bg        | 15s      | 2.35:1 | Looping MP4 + poster  |
| Contact background     | 15s      | 2.35:1 | Looping MP4 + poster  |
| Product hero ×4        | 15s      | 1:1    | MP4 + posterized JPG  |
| Factory image          | still    | 3:2    | JPG                   |
| Advantage icons ×4     | still    | 1:1    | PNG → traced SVG      |
| FAQ illustration       | still    | 4:3    | PNG → traced SVG      |

---

## After you generate

When you paste the rendered files into the project:

| Old path                              | New path                                |
|---------------------------------------|------------------------------------------|
| `HERO_VIDEO` (in `src/content.ts`)    | `public/media/hero/hero-loop.mp4`        |
| `public/media/hero/banner1.jpg`       | `public/media/hero/about-bg.mp4` (+ `.jpg` poster) |
| `public/media/hero/banner4.jpg`       | `public/media/hero/cert-bg.mp4` (+ `.jpg` poster) |
| `public/media/hero/banner5.jpg`       | `public/media/hero/contact-bg.mp4` (+ `.jpg` poster) |
| `public/media/products/cup-lid-full.jpg` | `public/media/products/cup-lid-full.jpg` (replacement)|
| `public/media/products/cup-full.jpg`  | `public/media/products/cup-full.jpg` (replacement)     |
| `public/media/products/plate-full.jpg`| `public/media/products/plate-full.jpg` (replacement)   |
| `public/media/products/board-full.jpg`| `public/media/products/board-full.jpg` (replacement)   |
| `public/media/factory/sy_gy.jpg`      | `public/media/factory/sy_gy.jpg` (replacement)         |
| `src/components/Icons.tsx`           | New bespoke SVG icons                     |

After dropping files, update `HERO_VIDEO` constant in `src/content.ts` and
the `SITE.about.bgImage`, `SITE.certificates.bgImage`, `SITE.contact.bgImage`
URLs to point at the new files (or add `<source type="video/mp4">` poster
fallback).
