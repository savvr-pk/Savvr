# SiteEffects

Values are computed styles read from sweet-tape.com on 23 December 2026 at 1440, 768 and 390px wide.

## Overview

- **Files:** `src/components/sections/SiteEffects.tsx`
- **Reference frames:** `docs/design-references/desktop.jpg`, `tablet.jpg`, `mobile.jpg`
- **Interaction model:** Continuous.

## Structure

.cursor-arrow

## Behaviour

- Smooth scrolling through Lenis, duration 1.8.
- Custom cursor on fine pointers only. It becomes a hand over links and buttons, scales to 1.18 on hover and 0.86 while pressed.
- Both are off under reduced motion, except that the cursor still follows without easing.

## Responsive

No cursor on touch devices.

## Assets

new-cursor.svg, cursor-pointer.svg. All under `public/sweettape/`.

## Computed styles

### `.cursor-arrow`

| Property | 1440 | 768 | 390 |
|---|---|---|---|
| position | fixed |  |  |
| display | block |  |  |
| width | 48px |  |  |
| height | 52px |  |  |
| fontFamily | Inter Tight |  |  |
| fontSize | 16px |  |  |
| fontWeight | 400 |  |  |
| lineHeight | 24px |  |  |
| color | rgb(0, 0, 0) |  |  |
| zIndex | 9999 |  |  |
