import type { CSSProperties } from "react";

/** Inline styles that may also set custom properties. */
export type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Accent palettes. Their colours live in tokens.css under [data-tone="<name>"]. */
export type Tone = "orange" | "yellow" | "lime" | "coral" | "blue" | "sky";

export type PeelBack = "lime" | "cream";

export interface NavItem {
  label: string;
  href: string;
  thumb: string;
}

/** Which way the home page travels while it tells its story. */
export type Direction = "vertical" | "horizontal";

/** One part of "What is Savvr". */
export interface Beat {
  /** Lines of giant type. photoAt puts the inline photo before that word, or after the last one. */
  lines: { words: string[]; photoAt?: number }[];
  inline: string;
  text: string;
  photo: { src: string; alt: string };
}

/** A kind of business we work with. */
export interface Place {
  name: string;
  examples: string;
  tone: Tone;
  /** Bag cut-out shown on the card. */
  bag: string;
}

export interface Step {
  tone: Tone;
  title: string;
  text: string;
  photo: { src: string; alt: string };
  /** Loose food at the edges of the panel. x and y are percentages of the panel, d a width in --u. */
  food: { src: string; x: number; y: number; d: number; turn: number }[];
}

export interface FoodItem {
  src: string;
  /** Width in vw, and where it rests if nothing moves. */
  w: number;
  x: number;
  y: number;
  turn: number;
  /** Width over height. */
  ratio: number;
  /** Outline for the physics, as fractions of the picture. Convex, clockwise. */
  hull: [number, number][];
}

export type SocialId = "instagram" | "whatsapp" | "email";
export interface Social {
  id: SocialId;
  label: string;
  /** Leave empty until the address exists. The circle then shows without a link. */
  href: string;
}

export interface Question {
  q: string;
  a: string;
}
