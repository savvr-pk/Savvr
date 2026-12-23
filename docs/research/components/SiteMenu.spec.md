# SiteMenu

Values are computed styles read from sweet-tape.com on 23 December 2026 at 1440, 768 and 390px wide.

## Overview

- **Files:** `src/components/sections/SiteMenu.tsx`
- **Reference frames:** `docs/design-references/desktop.jpg`, `tablet.jpg`, `mobile.jpg`
- **Interaction model:** Click-driven.

## Structure

nav.site-menu > .menu-panel > .menu-sheet > .menu-list > .menu-item (rule, thumb, label, arrow); button.menu-tab; button.menu-sound

## Behaviour

- The tab drops in 0.7s after the preloader releases.
- Opening pulls the sheet down over 0.7s with overshoot. Each item follows 0.16s after the last: dotted rule wipes in, letters rise, arrow pops.
- Closing takes 0.85s. Escape, a click outside and choosing a link all close it. Escape returns focus to the tab.
- Hovering a link opens a photo to its left and turns the arrow.
- The sound switch starts off. It is a toggle button with a roll as its knob.

## Responsive

On mobile the tab sits on the right edge, turned 90 degrees, and the sheet slides in sideways.

## Assets

4 thumbnails, tape-sound-ball.webp, menu sounds. All under `public/sweettape/`.

## Computed styles

### `.site-menu`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | fixed | fixed | fixed |
| display | block | block | flex |
| width | 446.391px | 238.078px | 64.5156px |
| height | 87.5625px | 46.6875px | 322.938px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| zIndex | 101 | 101 | 101 |

### `.menu-panel`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 446.391px | 238.078px |  |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| backgroundColor | rgb(244, 243, 239) | rgb(244, 243, 239) | rgb(244, 243, 239) |
| borderRadius | 0px 0px 0px 12.96px | 0px 0px 0px 6.912px | 0px 0px 0px 11.7px |

### `.menu-sheet`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | block | block | block |
| width | 446.391px | 238.078px | 273px |
| height | 419.406px | 223.703px | 322.938px |
| padding | 20.16px 20.16px 7.2px 14.4px | 10.752px 10.752px 3.84px 7.68px | 19.5px 15.6px 11.7px 11.7px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |

### `.menu-item`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |

### `.menu-link`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | flex | flex | flex |
| height | 95.04px | 50.688px | 72.15px |
| padding | 0px 37.44px 0px 0px | 0px 19.968px 0px 0px | 0px 10.14px 0px 0px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |

### `.menu-label`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| display | flex | flex | flex |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 60.0048px | 32.0026px | 35.88px |
| fontWeight | 800 | 800 | 800 |
| lineHeight | 60.0048px | 32.0026px | 35.88px |
| letterSpacing | -1.8px | -0.96px | -1.248px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |

### `.menu-arrow`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | absolute | absolute | absolute |
| display | grid | grid | grid |
| width | 24.48px | 13.056px | 25px |
| height | 24.48px | 13.056px | 25px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| backgroundColor | rgb(182, 254, 0) | rgb(182, 254, 0) | rgb(182, 254, 0) |
| borderRadius | 50% | 50% | 50% |

### `.menu-tab`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | relative |
| display | block | block | block |
| width | 133.906px | 71.4219px | 65.5156px |
| height | 87.5625px | 46.6875px | 109.188px |
| margin | 0px 0px 0px 312.484px | 0px 0px 0px 166.656px | 0px -1px 0px 0px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16px | 16px | 16px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24px | 24px | 24px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |

### `.menu-tab-sheet`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | relative | relative | absolute |
| display | block | block | block |
| width | 133.906px | 71.4219px | 109.188px |
| height | 87.5625px | 46.6875px | 65.5156px |
| padding | 37.705px 0px 0px | 19.9763px 0px 0px | 23.439px 0px 0px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 20.0016px | 11px | 19.89px |
| fontWeight | 700 | 700 | 700 |
| lineHeight | 16.0013px | 8.8px | 15.912px |
| letterSpacing | -0.6048px | -0.32256px | -0.6123px |
| color | rgb(1, 57, 0) | rgb(1, 57, 0) | rgb(1, 57, 0) |
| backgroundColor | rgb(244, 243, 239) | rgb(244, 243, 239) | rgb(244, 243, 239) |

### `.menu-sound`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | fixed | fixed | fixed |
| display | block | block | block |
| width | 85.6719px | 82.2969px | 83.8438px |
| height | 39.1562px | 37.3906px | 38.1406px |
| fontFamily | futura-pt-condensed | futura-pt-condensed | futura-pt-condensed |
| fontSize | 16.56px | 14.5px | 15.99px |
| fontWeight | 400 | 400 | 400 |
| lineHeight | 24.84px | 21.75px | 23.985px |
| color | rgb(227, 232, 224) | rgb(227, 232, 224) | rgb(227, 232, 224) |
| backgroundColor | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| borderRadius | 1440px | 768px | 390px |
