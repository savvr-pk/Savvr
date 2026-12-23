# WaveBand

Values are computed styles read from sweet-tape.com on 23 December 2026 at 1440, 768 and 390px wide.

## Overview

- **Files:** `src/components/sections/WaveBand.tsx`
- **Reference frames:** `docs/design-references/desktop.jpg`, `tablet.jpg`, `mobile.jpg`
- **Interaction model:** Time-driven marquee whose speed follows scroll velocity.

## Structure

section.wave-band > svg > path.band-tape, text.band-text > textPath, image.band-badge, path.band-tape-grain

## Behaviour

- Text and badges travel along one sine path. Badges sit on the path and turn with its slope.
- Scrolling adds speed, then the band eases back to its idle pace.
- Stops while off screen and under reduced motion.

## Responsive

Same path at every width. The band is taller relative to the screen on mobile.

## Assets

sibling-opp-normal.webp, paper-overlay.webp. All under `public/sweettape/`.

## Computed styles

### `.wave-band, .band, [class*=band]`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 243px | 129.594px | 131.625px |
| margin | -243px 0px 0px | -129.6px 0px 0px | -131.625px 0px 0px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
