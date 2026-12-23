import { GLYPHS } from "@/content/glyphs";
import type { Vars } from "@/types/content";

/** The most letters a stage word can have. */
export const LETTER_SLOTS = 8;

/* Pairs that look too far apart at their natural spacing, in glyph units. */
const TIGHT: Record<string, number> = { AV: -34, LA: -4, TY: -20, KY: -20, RY: -10, EY: -8, FL: 2 };
const GAP = 8;

const shape = (d: string, box: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" preserveAspectRatio="none"><path fill-rule="evenodd" d="${d}"/></svg>`)}")`;

/** CSS for a big stage word: its letter count, its total width, and one set of variables per letter. */
export function setWordVars(word: string): { word: Vars; letters: Vars[] } {
  let width = 0;
  const letters = Array.from(word, (c, i): Vars => {
    const g = GLYPHS[c];
    if (!g) throw new Error(`No lettering for "${c}". Add it in scripts/make-lettering.py.`);
    const kern = i ? (TIGHT[word[i - 1] + c] ?? 0) + GAP : 0;
    width += g.w + kern;
    return { "--glyph": shape(g.d, g.box), "--lw": g.w, "--lh": g.h, "--i": i, "--kern": kern, "--dy": `calc(${g.drop} * var(--unit, 0px))` };
  });
  return { word: { "--letters": letters.length, "--word-w": width }, letters };
}

export const rupees = (n: number) => `Rs ${n.toLocaleString("en-PK")}`;
