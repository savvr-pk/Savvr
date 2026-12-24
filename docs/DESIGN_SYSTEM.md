# Design system

The Savvr look. It uses SweetTape's colours, type and motion, taken from sweet-tape.com and rebuilt as tokens. The live version, with an editor, is at `/design-system`.

## The idea

One very loud colour, very heavy condensed type, and objects that behave like paper and tape. Each section has one short message at enormous size, and everything else is small and quiet.

Five rules hold it together:

1. **One loud surface.** Brand covers most of the page. Canvas is the rest between bursts.
2. **One hue per card or step.** Its background, title, label and text are tones of the same colour.
3. **No plain edges.** Sections bow, photos tilt two to eight degrees, and tape holds things on.
4. **Hard shadows.** Offset and never blurred.
5. **Things arrive like objects.** They rise, flip, peel or overshoot. Nothing simply fades in.

## Tokens

There are three tiers, all in `src/styles/tokens.css`.

| Tier | Example | Who reads it |
|---|---|---|
| Palette | `--lime-500` | Only the tier below |
| Role | `--brand`, `--canvas`, `--radius-chip`, `--ease-pop` | Every component |
| Tone | `[data-tone="orange"] { --bg … }` | Anything inside that element |

### Colour roles

| Role | Colour | Used for |
|---|---|---|
| `--brand` | `#b6fe00` | Hero, story, calls to action, type on dark |
| `--brand-ink` | `#013900` | Type on Brand |
| `--canvas` | `#034102` | Page and footer |
| `--canvas-deep` | `#003500` | Small print chips on Canvas |
| `--paper` | `#f4f3ef` | Menu sheet |
| `--craft-ink` | `#754402` | Type on cardboard |
| `--stage-bg` | `#ff7e00` | The default accent surface |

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
| `PillButton` | The main action. One per screen |
| `FloatingCta` | The main action while scrolling. Hides when a `[data-cta]` element is on screen |
| `Letters`, `ArchedLine` | Headlines that rise letter by letter, flat or on an arch |
| `Peel` | A strip of tape. `--peel` runs from 0 (peeled) to 1 (stuck). Render `PeelFilters` once per page |
| `HandNote` | A note that writes itself |

Most are in `src/components/ui/`. Section styles are in CSS layers, so Tailwind utilities can override any of them.

## How to change it

**Recolour the site.** Open `/design-system`, pick colours, and press Copy CSS. Paste the lines over the ones with the same names in `src/styles/tokens.css`. Until then, edits only show in your browser.

**Change a card's colours.** Give it another `data-tone`, or edit that tone's line in `tokens.css`.

**Change the words.** They are in `src/content/`: `home.ts`, `business.ts`, and `site.ts` for the menu and footer.

**Change which way the three steps travel.** `DIRECTION` in `src/content/version.ts` sends them down or sideways. Everything else on the page always goes down. It is the only line that differs between the branches `landing/down` and `landing/sideways`. Make every other change on `landing/down`, then merge that into `landing/sideways`.

**Move or add a part of the story.** The words and photos are in `STORY`. Where each part sits is at the end of `src/styles/sections/story.css`, once for wide screens and once for tall ones. The camera finds its own way between them.

**Open the WhatsApp group.** Paste its invite link into `GROUP_LINK` in `src/content/site.ts`. Until then the buttons lead to the join section, which says the group opens soon.

**Add the Instagram and email links.** Fill in `href` in `SOCIALS` in `src/content/site.ts`. A circle without one shows but isn't a link.

**Change the heading font.** Replace the faces in `src/styles/fonts.css`. The layout is sized for a heavy condensed font, so a wide one will overflow.

**Change photos, food cutouts and sounds.** Replace the files in `public/savvr/`, or point the content file at new ones. A new cutout in the footer needs its outline in `FOOTER_FOOD`, so it bounces off its real shape.

**Change the motion.** Edit `MOTION`. For anything that waits before it plays, use `enter()` from the same file and not `gsap.fromTo`, which can lose its start state while the page loads.

## Before Savvr launches

- **Confirm the facts on the page.** Prices, payment methods, the food licence and the launch area were written before they were decided.
- **Remove `noindex`.** `src/app/layout.tsx` keeps the site out of search.
