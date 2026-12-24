import type { Direction } from "@/types/content";

/** Which way the three steps travel. The rest of the page always goes down.
    This line is the only difference between the two versions of the site:
    "vertical" on the branch landing/down, "horizontal" on landing/sideways. */
export const DIRECTION: Direction = "horizontal";
