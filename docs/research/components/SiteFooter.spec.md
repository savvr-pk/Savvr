# SiteFooter

Values are computed styles read from sweet-tape.com on 23 December 2026 at 1440, 768 and 390px wide.

## Overview

- **Files:** `src/components/sections/SiteFooter.tsx`, `src/components/sections/footer-motion.ts`
- **Reference frames:** `docs/design-references/desktop.jpg`, `tablet.jpg`, `mobile.jpg`
- **Interaction model:** Scroll-triggered entrance, then a live physics simulation.

## Structure

footer.site-footer > .footer-nav > a.footer-link (label + dot), .footer-bottom > .footer-mark, .footer-headline, .footer-balls (4 rolls, 3 social links), .footer-legal

## Behaviour

- Links rise at 80% of the viewport, dots pop at 0.3s, headline at 0.24s.
- Rolls are thrown in from alternating sides every 0.26s, collide, and settle on the floor.
- The pointer shoves rolls it sweeps past. Rolls can be picked up and thrown. A drag longer than 6px does not open the social link.
- Hits play a sound scaled by impact, if sound is on.
- Link hover sends the letters up and brings them back from below, one after another.

## Responsive

Links sit on one row from 744px and in two columns on mobile. Rolls are larger relative to the screen on mobile. Reduced motion places them in a fixed arrangement.

## Assets

4 roll images, social icons, ball-hit sound. All under `public/sweettape/`.

## Computed styles

### `.site-footer`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 961.031px | 512.516px | 644.781px |
| padding | 148.838px 0px 0px | 79.3805px 0px 0px | 40.3104px 0px 0px |
| margin | -148.838px 0px 0px | -79.3805px 0px 0px | -40.3104px 0px 0px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
| backgroundColor | rgb(3, 65, 2) | rgb(3, 65, 2) | rgb(3, 65, 2) |
| zIndex | 100 | 100 | 100 |

### `.footer-nav ul`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | flex | flex | grid |
| width | 1440px | 768px | 390px |
| height | 104.234px | 55.5625px | 97.5px |
| padding | 46.08px 14.4px 0px | 24.576px 7.68px 0px | 35.1px 19.5px 0px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |

### `.footer-link`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | flex | flex | flex |
| width | 182.656px | 97.4375px | 117.594px |
| height | 58.1562px | 31px | 23.4062px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 40.32px | 21.504px | 23.4px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 40.32px | 21.504px | 23.4px |
| letterSpacing | -0.72px | -0.384px | -0.585px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |

### `.footer-link-dot`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | block | block | block |
| width | 8.92188px | 4.75px | 5.45312px |
| height | 8.92188px | 4.75px | 5.45312px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 40.32px | 21.504px | 23.4px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 40.32px | 21.504px | 23.4px |
| letterSpacing | -0.72px | -0.384px | -0.585px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
| backgroundColor | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
| borderRadius | 50% | 50% | 50% |

### `.footer-headline`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | block | block | block |
| width | 1440px | 768px | 390px |
| height | 337.266px | 179.859px | 179.219px |
| padding | 34.56px 0px 0px | 18.432px 0px 0px | 31.2px 0px 0px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 207.36px | 110.592px | 101.4px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 151.373px | 80.7322px | 74.022px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |

### `.footer-mark`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 190.359px | 101.516px | 93.5938px |
| height | 117.609px | 62.7188px | 57.8125px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
| zIndex | 3 | 3 | 3 |

### `.footer-ball`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | grid | grid | grid |
| width | 269.266px | 143.609px | 115.219px |
| height | 269.266px | 143.609px | 115.219px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
| borderRadius | 50% | 50% | 50% |

### `.footer-legal`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | block | block | block |
| width | 255.141px | 216.094px | 204.297px |
| height | 22.9219px | 19px | 19.4844px |
| padding | 4.9968px | 4px | 4.68px 6.24px |
| fontFamily | Inter Tight | Inter Tight | Inter Tight |
| fontSize | 12.96px | 11px | 10.14px |
| fontWeight | 500 | 500 | 500 |
| lineHeight | 12.96px | 11px | 10.14px |
| color | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
| backgroundColor | rgb(0, 53, 0) | rgb(0, 53, 0) | rgb(0, 53, 0) |
| borderRadius | 8.0064px | 4.27008px | 5.46px |
| zIndex | 42 | 42 | 42 |
