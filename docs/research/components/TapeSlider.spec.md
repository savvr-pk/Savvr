# TapeSlider

Values are computed styles read from sweet-tape.com on 23 December 2026 at 1440, 768 and 390px wide.

## Overview

- **Files:** `src/components/sections/TapeSlider.tsx`, `src/components/sections/slider-motion.ts`, `src/lib/three/tape-viewer.ts`
- **Reference frames:** `docs/design-references/desktop.jpg`, `tablet.jpg`, `mobile.jpg`
- **Interaction model:** Click-driven. Also arrow keys on the orbit and previous/next buttons on mobile. Entrance runs once, when the section is 45% up the screen.

## Structure

section.tape-slider-parent > .wrapper > .bg-overlay (two layers), .subhead, .sweep-paint, .roll-parent > .rail-track > 6 buttons, .tape-slide > .left (chips, copy) + .middle (photos, lettering, .explore-button, .key-visual), .tape-nav

## Behaviour

- 0s: the halo closes, the lettering drops out and the 3D roll turns edge-on.
- 0.12s: the orbit rotates by the shortest path over 0.85s. Photos flip on their Y axis and chips leave to the left.
- 0.75s: the new colour sweeps down behind a curved edge over 0.85s. Lettering rises in the new colour once the edge has passed it.
- 1.6s: new chips and copy arrive.
- A second click finishes the current change at once and starts the next.
- If WebGL or a model fails, flat card art is shown instead.
- On wide, short screens the stage lifts by up to 3.6vw so nothing is cut off.

## States

| Product | Word | Stage | Chips |
|---|---|---|---|
| masking | CREATIVE | #fa8005 | LABELING, PAINT WORK, BUNDLING |
| double | TRUSTY | #50cbff | INVISIBLE HOLDING, SMOOTH MOUNTING, QUICK PATCHING |
| stationery | BUDDY | #ff7b5f | SMALL REPAIRS, STICK & GO, DESK DRAWER ESSENTIALS |
| cloth | FIXER | #2e3eac | QUICK FIX, STRONG REPAIRS, BUNDLING |
| opp | RELIABLE | #b6fe00 | SEALING, PACKAGING, WRAPPING |
| opp-quiet | SILENT | #f7d000 | CHILL BUNDLING, QUIET LABELING, SOFT PACKING |

## Responsive

Desktop and tablet show the orbit on the right. Mobile hides it, adds previous/next buttons, and moves photos, chips and copy under the roll.

## Assets

6 GLB models, 6 cards, 6 roll thumbnails, 12 photos, 4 tape strips, lettering masks in words/, slide-change sound. All under `public/sweettape/`.

## Computed styles

### `.tape-slider-parent`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 1072.8px | 821.75px | 826.797px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| zIndex | 10 | 10 | 10 |

### `.tape-slider-parent .subhead`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 171.672px | 119.078px | 133.328px |
| height | 35.5px | 23px | 27.2969px |
| padding | 9.7632px 9.7632px 9.7632px 25.5974px | 6px 6px 6px 17.6px | 7.41px 7.41px 7.41px 19.968px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 15.9984px | 11px | 12.48px |
| fontWeight | 700 | 700 | 700 |
| lineHeight | 15.9984px | 11px | 12.48px |
| letterSpacing | -0.4752px | -0.25344px | -0.39px |
| color | rgb(215, 121, 26) | rgb(215, 121, 26) | rgb(215, 121, 26) |
| backgroundColor | rgb(255, 220, 19) | rgb(255, 220, 19) | rgb(255, 220, 19) |
| borderRadius | 6.048px | 3.2256px | 4.68px |
| zIndex | 6 | 6 | 6 |

### `.tag .h6`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 82.9688px | 56.9531px | 64.375px |
| height | 35.5px | 23px | 27.2969px |
| padding | 9.7632px 9.7632px 9.7632px 25.5974px | 6px 6px 6px 17.6px | 7.41px 7.41px 7.41px 19.968px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 15.9984px | 11px | 12.48px |
| fontWeight | 700 | 700 | 700 |
| lineHeight | 15.9984px | 11px | 12.48px |
| letterSpacing | -0.4752px | -0.25344px | -0.39px |
| color | rgb(215, 121, 26) | rgb(215, 121, 26) | rgb(215, 121, 26) |
| backgroundColor | rgb(255, 220, 19) | rgb(255, 220, 19) | rgb(255, 220, 19) |
| borderRadius | 6.048px | 3.2256px | 4.68px |

### `.subtext .h5`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | block | block | block |
| width | 193px | 132px | 183px |
| height | 106.406px | 72.5781px | 76.1875px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16.128px | 11px | 14.43px |
| fontWeight | 600 | 600 | 600 |
| lineHeight | 21.289px | 14.52px | 19.0476px |
| color | rgb(255, 220, 19) | rgb(255, 220, 19) | rgb(255, 220, 19) |

### `.rail-track`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 235.656px | 125.688px | 63.8274px |
| height | 235.656px | 125.688px | 63.8274px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |

### `.rail-track button`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 100.797px | 53.75px | 27.3px |
| height | 100.797px | 53.75px | 27.3px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| zIndex | 2 | 2 | 2 |

### `.showcase`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 204px | 204px | 204px |
| height | 210px | 210px | 210px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| zIndex | 10 | 10 | 10 |

### `.top-title`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | flex | flex | flex |
| width | 379px | 202.125px | 241.797px |
| height | 208.594px | 108.688px | 131.094px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| zIndex | 3 | 3 | 3 |

### `.bottom-title`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | flex | flex | flex |
| width | 664.766px | 354.5px | 336.531px |
| height | 216.422px | 115.422px | 109.578px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |

### `.key-visual`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 357.172px | 190.484px | 210.594px |
| height | 357.172px | 190.484px | 210.594px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| zIndex | 15 | 15 | 15 |

### `.explore-button`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | grid | grid | grid |
| width | 165.594px | 88.3125px | 89.6875px |
| height | 165.594px | 88.3125px | 89.6875px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| backgroundColor | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| borderRadius | 50% | 50% | 50% |
| boxShadow | rgb(255, 255, 255) 0px 0px 0px 2.016px inset, rgba(0, 0, 0, 0.14) 0px  | rgb(255, 255, 255) 0px 0px 0px 1.0752px inset, rgba(0, 0, 0, 0.14) 0px | rgb(255, 255, 255) 0px 0px 0px 1.17px inset, rgba(0, 0, 0, 0.14) 0px 2 |
| zIndex | 14 | 14 | 16 |

### `.tape-nav`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
