# Preloader

Values are computed styles read from sweet-tape.com on 23 December 2026 at 1440, 768 and 390px wide.

## Overview

- **Files:** `src/components/sections/Preloader.tsx`
- **Reference frames:** not in the contact sheets; it finishes before the first frame
- **Interaction model:** Time-driven, once per full page load of the home page.

## Structure

.site-preloader > 6 x .preloader-layer + .preloader-sheet > .preloader-mark

## Behaviour

- The logo lands as a flexible sticker over 0.92s, unrolls, rebounds and settles.
- At 2.9s seven colour sheets lift away in turn, about 0.09s apart and 1.05s each, each with a curved edge.
- The hero roll starts as the last sheet lifts. All other entrances wait until it is just over halfway up.
- Skipped under reduced motion and on client-side navigation.

## Responsive

The logo is larger relative to the screen on mobile.

## Assets

preloader-image.svg. All under `public/sweettape/`.

## Computed styles

### `.site-preloader`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | fixed | fixed | fixed |
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 900px | 1024px | 844px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| zIndex | 500 | 500 | 500 |

### `.preloader-layer`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 1048.83px | 1103.38px | 884.297px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| backgroundColor | rgb(255, 123, 95) | rgb(255, 123, 95) | rgb(255, 123, 95) |
| zIndex | 6 | 6 | 6 |

### `.preloader-sheet`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | grid | grid | grid |
| width | 1440px | 768px | 390px |
| height | 1048.83px | 1103.38px | 884.297px |
| padding | 0px 0px 148.838px | 0px 0px 79.3805px | 0px 0px 40.3104px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| backgroundColor | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
| zIndex | 7 | 7 | 7 |

### `.preloader-mark`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | block | block | block |
| width | 216px | 115.188px | 179.391px |
| height | 133.438px | 71.1562px | 110.812px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
