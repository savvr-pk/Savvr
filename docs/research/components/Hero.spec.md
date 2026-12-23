# Hero

Values are computed styles read from sweet-tape.com on 23 December 2026 at 1440, 768 and 390px wide.

## Overview

- **Files:** `src/components/sections/Hero.tsx`, `src/components/sections/hero-motion.ts`, `src/lib/three/hero-tape.ts`, `src/lib/three/sticky-note.ts`, `src/lib/three/peel-logo.ts`
- **Reference frames:** `docs/design-references/desktop.jpg`, `tablet.jpg`, `mobile.jpg`
- **Interaction model:** Time-driven entrance, then scroll-driven. The logo and note also react to the pointer.

## Structure

section.hero-section > .hero-wrapper > (.top > .arc-foot, .corner-mark, .title) + .hero-tape (WebGL host) + .bottom-part > .cardboard-wrapper, .sticky-note, photos, .hand-note, tape strips

## Behaviour

- Letters rise from 130% below a clipped line in random order. 0.6s each, 0.025s apart, 0.3s after the preloader releases.
- The 3D roll enters from 13vw below at 82% scale over 1.3s with overshoot.
- On scroll the roll turns side on, unwinds a clear strip down the page, tears it off and faces front again. Fully reversible.
- The cardboard copy is written letter by letter by scroll position and never un-writes.
- The logo is a bending sheet whose corner peels. The note is a canvas-drawn sheet that lifts toward the pointer.
- Letters lean away from the pointer and spring back.

## Responsive

From 744px up the layout is one proportional vw canvas. Below that the title, note, photos and cardboard restack and the roll grows to about 47vw.

## Assets

tapes/*.glb, logo SVG, cardboard, lemon and gift photos, tape strips, tape-stretch loop sound. All under `public/sweettape/`.

## Computed styles

### `.hero-section`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 2565.19px | 1368.09px | 1411.8px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| backgroundColor | rgb(3, 65, 2) | rgb(3, 65, 2) | rgb(3, 65, 2) |

### `.hero-section .title .char`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | block | block | block |
| width | 24.0938px | 12.8594px | 17.8594px |
| height | 23.9844px | 12.7969px | 17.7031px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 33.7968px | 18.025px | 24.96px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 23.9957px | 12.7977px | 17.7216px |
| letterSpacing | -1.3536px | -0.72192px | -0.936px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |

### `.corner-mark`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 182.297px | 100.375px | 136.562px |
| height | 36px | 20px | 28.0938px |
| padding | 0px 0px 0px 12.24px | 0px 0px 0px 6.528px | 0px 0px 0px 10.92px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 20.0016px | 11px | 14.82px |
| fontWeight | 700 | 700 | 700 |
| lineHeight | 18px | 10px | 14.04px |
| letterSpacing | -0.6048px | -0.32256px | -0.468px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |

### `.cardboard-wrapper`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 739.703px | 394.5px | 389px |
| height | 942.5px | 502.656px | 389px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| zIndex | 0 | 0 | 0 |

### `.cardboard-wrapper .h2`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block |  |
| width | 495.953px | 264.5px |  |
| height | 621.562px | 331.453px |  |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 87.4224px | 46.6253px | 22.62px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 69.0637px | 36.834px | 19.0008px |
| letterSpacing | -2.6208px | -1.39776px | -0.858px |
| color | rgb(117, 68, 2) | rgb(117, 68, 2) | rgb(117, 68, 2) |
| zIndex | 10 | 10 | 10 |

### `.hand-note .hand-ink`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 120.203px | 94.5156px | 120.297px |
| height | 60px | 47.1875px | 60px |
| fontFamily | "Nothing You Could Do", "Nothing You Could Do Fallback", cursive | "Nothing You Could Do", "Nothing You Could Do Fallback", cursive | "Nothing You Could Do", "Nothing You Could Do Fallback", cursive |
| fontSize | 13.9997px | 11px | 14.001px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 15.0005px | 11.8px | 14.9994px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
