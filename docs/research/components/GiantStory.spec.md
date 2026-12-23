# GiantStory

Values are computed styles read from sweet-tape.com on 23 December 2026 at 1440, 768 and 390px wide.

## Overview

- **Files:** `src/components/sections/GiantStory.tsx`, `src/components/sections/story-motion.ts`
- **Reference frames:** `docs/design-references/desktop.jpg`, `tablet.jpg`, `mobile.jpg`
- **Interaction model:** Scroll-driven. The section is pinned and vertical scroll moves a camera over an oversized canvas.

## Structure

section.giant-pinning > .wrapper (pinned) > .giant-canvas > .top-title, 3 x .giant-row (h3.giant, .giant-slot, .giant-prop, .giant-note), .diag-down-arrow, .diag-up-arrow

## Behaviour

- Path: title, row 1 left to right, diagonal down, row 2, diagonal up, row 3. Pin length equals path length in px, so speed is constant. Scrub 0.6s.
- Turns sharper than 70 degrees are rounded with a short curve.
- Letters rise in batches of up to 5 as they enter. Tapes stick down 0.3s later. Arrows draw over 0.9s, then their heads over 0.3s.
- Photos and badges drift at their own rate across the screen. Badges also rotate by up to 8 degrees.
- A row is always completed before the camera leaves it, however fast the scroll.

## Responsive

Same path logic at every width. A row that fits the screen gets one centred stop instead of a left and a right one. Reduced motion shows all rows stacked with no pin.

## Assets

index numerals, 6 photos, 5 roll badges, kraft and black tape strips. All under `public/sweettape/`.

## Computed styles

### `.giant-pinning`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 8808.02px | 9209.2px | 6203.3px |
| padding | 148.838px 0px 259.2px | 79.3805px 0px 248.832px | 40.3104px 0px 0px |
| margin | -148.838px 0px 0px | -79.3805px 0px 0px | -40.3104px 0px -195.8px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| zIndex | 11 | 11 | 11 |

### `.giant-canvas`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 900px | 1024px | 844px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |

### `.giant-pinning .top-title .h2`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | flex | flex | flex |
| width | 607.406px | 518.453px | 369.875px |
| height | 207.891px | 177.375px | 126.094px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 90px | 76.8px | 54.6px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 69.3px | 59.136px | 42.042px |
| letterSpacing | -2.7072px | -2.304px | -1.56px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |

### `.giant`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | flex | flex | flex |
| width | 2397.09px | 2301.27px | 1558.17px |
| height | 451px | 432.953px | 293.156px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 549.994px | 528px | 357.513px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 450.995px | 432.96px | 293.161px |
| letterSpacing | -2.74997px | -2.64px | -1.78756px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| zIndex | 1 | 1 | 1 |

### `.giant-slot`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | flex | flex | flex |
| width | 327.078px | 314px | 212.609px |
| height | 327.078px | 314px | 212.609px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 549.994px | 528px | 357.513px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 450.995px | 432.96px | 293.161px |
| letterSpacing | -2.74997px | -2.64px | -1.78756px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| zIndex | 2 | 2 | 2 |

### `.giant-card`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | block | block | block |
| width | 327.078px | 314px | 212.609px |
| height | 327.078px | 314px | 212.609px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 549.994px | 528px | 357.513px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 450.995px | 432.96px | 293.161px |
| letterSpacing | -2.74997px | -2.64px | -1.78756px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| borderRadius | 76.9991px | 73.92px | 50.0518px |
| boxShadow | rgba(0, 0, 0, 0.34) -10.0099px 14.2998px 0.288px 0px | rgba(0, 0, 0, 0.34) -9.6096px 13.728px 0.1536px 0px | rgba(0, 0, 0, 0.34) -6.50674px 9.29534px 0.078px 0px |

### `.giant-prop--shot`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 216px | 207.359px | 175.5px |
| height | 222.344px | 213.453px | 180.656px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 363.204px | 348.676px | 295.103px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 544.806px | 523.014px | 442.655px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| borderRadius | 50.8486px | 48.8146px | 41.3145px |
| zIndex | 2 | 2 | 2 |

### `.giant-prop--tag`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 327.016px | 313.938px | 175.5px |
| height | 327.016px | 313.938px | 175.5px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| zIndex | 1 | 1 | 1 |

### `.diag-down-arrow`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 374.391px | 359.422px | 243.359px |
| height | 249.547px | 239.609px | 162.234px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
