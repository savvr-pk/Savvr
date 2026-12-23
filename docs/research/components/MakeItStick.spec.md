# MakeItStick

Values are computed styles read from sweet-tape.com on 23 December 2026 at 1440, 768 and 390px wide.

## Overview

- **Files:** `src/components/sections/MakeItStick.tsx`
- **Reference frames:** `docs/design-references/desktop.jpg`, `tablet.jpg`, `mobile.jpg`
- **Interaction model:** Scroll-driven entrance and image pan.

## Structure

section.make-it-stick > .stick-row > .stick-shot > img, .stick-card > h2.stick-headline + p.stick-sub, .stick-tape

## Behaviour

- Headline letters rise at 75% of the viewport, 0.02s apart.
- The photo pans inside its frame by the amount it overhangs.
- The kraft strip presses down as it scrolls into view.
- Headline letters lean away from the pointer.

## Responsive

Side by side from 744px. Stacked on mobile, with the tape lying horizontally across the seam.

## Assets

group photo, opp-tape-x4.png. All under `public/sweettape/`.

## Computed styles

### `.make-it-stick`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 1026.81px | 547.625px | 812.484px |
| padding | 135px 128.664px 283.838px | 72px 68.6208px 151.38px | 42.9px 19.5px 83.2104px |
| margin | -1px 0px 0px | -1px 0px 0px | -1px 0px 0px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| backgroundColor | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |

### `.stick-row`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | grid | grid | grid |
| width | 1182.69px | 630.781px | 351px |
| height | 607.984px | 324.25px | 686.391px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |

### `.stick-shot`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 578px | 308.266px | 351px |
| height | 578px | 308.266px | 351px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| borderRadius | 175.003px | 93.335px | 97.5px |
| boxShadow | rgba(0, 0, 0, 0.34) 3.168px 4.608px 0.288px 0px | rgba(0, 0, 0, 0.34) 1.6896px 2.4576px 0.1536px 0px | rgba(0, 0, 0, 0.34) 0.858px 1.248px 0.078px 0px |

### `.stick-card`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | flex | flex | flex |
| width | 588.031px | 313.641px | 351px |
| height | 607.984px | 324.25px | 335.391px |
| padding | 60.9984px 28.8px 54.9936px | 32.5325px 15.36px 29.3299px | 35.1px 19.5px 31.2px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
| backgroundColor | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| borderRadius | 175.003px | 93.335px | 97.5px |

### `.stick-headline`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | block | block | block |
| width | 436.531px | 232.828px | 255.734px |
| height | 361.031px | 192.516px | 213.609px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 144.994px | 77.3299px | 85.8px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 120.345px | 64.1838px | 71.214px |
| letterSpacing | -2.664px | -1.4208px | -1.95px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |

### `.stick-sub`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | block | block | block |
| width | 218.094px | 179.609px | 210px |
| height | 23.7969px | 19.5938px | 22.9219px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 17.0064px | 14px | 16.38px |
| fontWeight | 700 | 700 | 700 |
| lineHeight | 23.809px | 19.6px | 22.932px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |

### `.stick-tape`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 319.984px | 170.656px | 246.562px |
| height | 101.203px | 53.9688px | 46.7188px |
| margin | -50.6016px 0px 0px -159.998px | -26.9875px 0px 0px -85.3325px | -23.3649px 0px 0px -123.283px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| zIndex | 2 | 2 | 2 |
