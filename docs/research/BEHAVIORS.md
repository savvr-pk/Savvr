# Behaviours

What moves on sweet-tape.com, and what starts it. Exact steps are in the spec for each component.

| Trigger | What happens | Where |
|---|---|---|
| First load | Logo lands and unrolls, seven colour sheets lift, the hero roll drops in, then letters rise | Preloader, Hero |
| Scroll | Tape unwinds from the hero roll, tears, and the roll turns back | Hero |
| Scroll | Cardboard copy is written letter by letter and stays written | Hero |
| Scroll | Tape strips press down, photos drift, the ribbon speeds up | Hero, WaveBand, MakeItStick |
| Scroll, pinned | A camera crosses an oversized canvas, along, down and up | GiantStory |
| Enters view | Headline letters rise in random order, chips flip in, notes write themselves | all sections |
| Click or arrow keys | The stage changes product: spin, orbit, colour sweep, new lettering | TapeSlider |
| Click | The menu sheet is pulled down, or sideways on mobile | SiteMenu |
| Click | Sound on or off. It starts off | SiteMenu |
| Hover | Letters lean away from the pointer | large headlines |
| Hover | Dotted ring turns, the button floods, its arrow rotates | Explore button |
| Hover | Letters leave upwards and return from below | footer links |
| Pointer move | 3D rolls, the logo and the sticky note lean toward the pointer | Hero, TapeSlider |
| Drag | Rolls can be pushed, picked up and thrown | SiteFooter |

## Reduced motion

Visitors who ask for less motion get a still page: no preloader, no pinning, no smooth scrolling. Every word and picture is visible from the start.

## Left out of the clone

The Awwwards badge, analytics, and the CMS live-preview code. The original also requests two files that return 404 (`tape-cut.mp3` and `sticky-note.png`), so they are not here either.
