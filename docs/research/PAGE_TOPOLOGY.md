# Page topology

sweet-tape.com home page, read on 23 December 2026. Top to bottom:

| # | Section | Component | Driven by | Surface |
|---|---|---|---|---|
| 1 | Hero, sticky note, cardboard copy, photos | `Hero` | time, then scroll | Brand, curving into Canvas |
| 2 | Ribbon of running text | `WaveBand` | time, scroll speed | Brand strip across Canvas and the stage |
| 3 | Product stage, six products | `TapeSlider` | click, arrow keys | the product's own colour |
| 4 | To create, to fix, to protect | `GiantStory` | scroll, pinned | Brand |
| 5 | Let's make it stick | `MakeItStick` | scroll | Brand, with a Brand ink card |
| 6 | Links and falling rolls | `SiteFooter` | scroll, then physics | Canvas |

Fixed on top, from the front: preloader (500), menu and sound switch (101), custom cursor. Smooth scrolling covers the whole page.

## How sections join

Every section ends in a curve, and the next one starts underneath it with a negative margin. `WaveBand` covers the join between the hero and the stage. The slider reserves room for the ribbon with `--band-clear`.

## Breakpoints

| Width | Layout |
|---|---|
| 1280px and up | Everything sized in vw, so the page scales as one picture |
| 744 to 1279px | Same layout, with minimum sizes on small text |
| Up to 743px | Restacked, with its own vw sizes |

Page height at 1440, 768 and 390px wide: 14135, 12299 and 9623px. The clone measures 14110, 12278 and 9604px. The gap comes from the heading font.
