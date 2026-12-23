import type { CSSProperties } from "react";

/** Inline styles that may also set custom properties. */
export type Vars = CSSProperties & Record<`--${string}`, string | number>;

export type BagId = "crusty" | "flaky" | "savoury" | "sweet" | "gooey" | "cosy";

export type PeelBack = "lime" | "cream";

export interface TapeStrip {
  src: string;
  back: PeelBack;
  width: string;
  height: string;
}

/** Colours live in tokens.css under [data-bag="<id>"]. */
export interface Bag {
  id: BagId;
  /** Read out by screen readers on the bag's button. */
  label: string;
  /** The big word. New letters need scripts/make-lettering.py. */
  word: string;
  /** What you pay and what it's worth, in rupees. */
  price: number;
  worth: number;
  tags: string[];
  copy: string;
}

export interface NavItem {
  label: string;
  href: string;
  thumb: string;
}

export interface StoryShot {
  src: string;
  tape: TapeStrip;
  /** How far the tape starts peeled, 0 to 1. */
  peelFrom: number;
}

export interface StoryRow {
  id: string;
  placement: "down-to-horizontal" | "diagdown-to-horizontal" | "diagup-to-horizontal";
  words: [string, string];
  index: string;
  card: StoryShot & { vars: Vars };
  prop: StoryShot & { vars: Vars };
  badges: { src: string; vars: Vars }[];
  note: { lines: string[]; vars: Vars };
}

export interface Question {
  q: string;
  a: string;
}
