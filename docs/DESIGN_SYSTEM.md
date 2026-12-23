# Design system

The Savvr look. It uses SweetTape's colours, type and motion, taken from sweet-tape.com and rebuilt as tokens. The live version, with an editor, is at `/design-system`.

## The idea

One very loud colour, very heavy condensed type, and objects that behave like paper and tape. Each section has one short message at enormous size, and everything else is small and quiet.

Five rules hold it together:

1. **One loud surface.** Brand covers most of the page. Canvas is the rest between bursts.
2. **One hue per product.** A product's stage, lettering, chips and copy are tones of the same colour.
3. **No plain edges.** Sections bow, photos tilt two to eight degrees, and tape holds things on.
4. **Hard shadows.** Offset and never blurred.
5. **Things arrive like objects.** They rise, flip, peel or overshoot. Nothing simply fades in.

## Tokens

There are three tiers, all in `src/styles/tokens.css`.

| Tier | Example | Who reads it |
|---|---|---|
| Palette | `--lime-500` | Only the tier below |
| Role | `--brand`, `--canvas`, `--radius-chip`, `--ease-pop` | Every component |
| Product | `[data-product="double"] { --bg … }` | Anything inside that element |

### Colour roles

| Role | Colour | Used for |
|---|---|---|
| `--brand` | `#b6fe00` | Hero, story, calls to action, type on dark |
| `--brand-ink` | `#013900` | Type on Brand |
| `--canvas` | `#034102` | Page and footer |
| `--canvas-deep` | `#003500` | Small print chips on Canvas |
| `--paper` | `#f4f3ef` | Menu sheet |
| `--craft-ink` | `#754402` | Type on cardboard |
| `--stage-bg` | `#ff7e00` | Stage before a product loads |

### Type

| Style | Font | Weight | Use |
|---|---|---|---|
| Heading | Futura Condensed ExtraBold on Mac, Sofia Sans Condensed elsewhere | 800 | Uppercase, tracking -0.03em, leading 0.86 or tighter |
| Label | Sofia Sans Condensed | 700 | Chips, tabs, corner marks |
| Body | Inter Tight | 600 | Two or three short sentences |
| Note | Nothing You Could Do | 400 | One handwritten aside per section |

### Shape and motion

| Token | Value | Effect |
|---|---|---|
| `--curve-depth` | `10.336vw` | How far section edges bow. `0vw` makes them straight |
| `--radius-chip`, `--radius-shot`, `--radius-panel` | `.42vw`, `3.472vw`, `12.153vw` | Chips, photos, large cards |
| `--drop-ink` | `#00000057` | Shadow colour |
| `--ease-pop`, `--ease-settle`, `--ease-reveal` | see file | Icons and labels, panels, pictures opening |
| `MOTION` in `src/lib/motion.ts` | | Durations and staggers for the scripted animation |

## Components

| Component | Use it for |
|---|---|
| `Tag` | Naming a section or a quality, in one to four words |
| `ExploreButton` | The single call to action on a stage |
| `Letters`, `ArchedLine` | Headlines that rise letter by letter, flat or on an arch |
| `RisingCopy` | Body copy that rises line by line |
| `Peel` | A strip of tape. `--peel` runs from 0 (peeled) to 1 (stuck). Render `PeelFilters` once per page |
| `HandNote` | A note that writes itself |

They are in `src/components/ui/`. Section styles are in CSS layers, so Tailwind utilities can override any of them.

## How to change it

**Recolour the site.** Open `/design-system`, pick colours, and press Copy CSS. Paste the lines over the ones with the same names in `src/styles/tokens.css`. Until then, edits only show in your browser.

**Change a product's colours.** Edit its `[data-product]` line in `tokens.css`.

**Change the words.** Everything is in `src/content/sweettape.ts`.

**Change the heading font.** Replace the faces in `src/styles/fonts.css`. The layout is sized for a heavy condensed font, so a wide one will overflow.

**Change photos, logo, sounds and 3D rolls.** Replace the files in `public/sweettape/`, or point the content file at new ones. The big words on the product stage are images in `public/sweettape/words/`, so new words need new artwork.

**Add a product.** Add its id to `src/types/content.ts`, an entry to `PRODUCTS`, a palette to `tokens.css`, and its lettering to `words/`.

**Change the motion.** Edit `MOTION`. For anything that waits before it plays, use `enter()` from the same file and not `gsap.fromTo`, which can lose its start state while the page loads.

## Before Savvr launches

- **Replace SweetTape's material.** The logo, product photos, label art, 3D models, sounds and copy belong to SweetTape and are here as reference only.
- **Raise the contrast on product stages.** Most of the original chip and copy colours fall below 4.5:1. The design system page shows the ratio for each. This matters most for prices and pickup times.
- **Remove `noindex`.** `src/app/layout.tsx` keeps the site out of search while it still shows another brand.
