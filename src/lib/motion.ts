import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export { gsap, ScrollTrigger };

export type Cleanup = () => void;
export const noop: Cleanup = () => {};

/** Motion tokens. CSS easings live in tokens.css; these drive the GSAP timelines. */
export const MOTION = {
  /** Headline letters rise out of a clipped line, in random order. */
  reveal: { hidden: 130, duration: 0.6, stagger: 0.025, delay: 0.3, ease: "power3.out" },
  /** Small label in the page corner. */
  corner: { delay: 0.55, perf: 0.5, textAt: 0.12, stagger: 0.012 },
  /** Body copy rises line by line. */
  body: { hidden: 110, duration: 0.72, stagger: 0.09, ease: "power3.out", start: "clamp(top 88%)" },
  /** Chips flip in on the Y axis. */
  chip: { from: -100, perspective: 420, duration: 0.85, ease: "back.out(1.4)" },
  /** Handwriting, multiplied by --hand-draw. */
  hand: { rule: 0.75, lift: 0.14, char: 0.06, lineBreak: 0.18 },
  /** Slider lettering. */
  word: { down: 0.32, up: 0.42, topStagger: 0.08, bottomStagger: 0.05 },
  /** Sideways story. */
  story: { stagger: 0.055, titleStagger: 0.014, batchWindow: 0.28, batchMax: 5, tapeDelay: 0.3, tape: 0.75, arrow: 0.9, arrowHead: 0.3 },
  scroll: { duration: 1.8, scrub: 0.6 },
} as const;

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isMobile = () => window.matchMedia("(max-width: 743px)").matches;
export const canHover = () => window.matchMedia("(hover: hover)").matches;
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function shuffle<T>(list: ArrayLike<T>): T[] {
  const out = Array.from(list);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Layout position in the document. Ignores transforms, unlike getBoundingClientRect. */
export function docTop(el: HTMLElement): number {
  let top = 0;
  for (let n: Element | null = el; n instanceof HTMLElement; n = n.offsetParent) top += n.offsetTop;
  return top;
}

const rootPx = (name: string) => {
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return v > 0 ? v : window.innerHeight;
};
/** Viewport height with mobile browser bars hidden. */
export const screenLarge = () => rootPx("--screen-lg");

/** Fires on real viewport changes. On touch, height-only changes are the URL bar, so they are skipped. */
export function onViewport(cb: () => void): Cleanup {
  let w = window.innerWidth;
  let h = window.innerHeight;
  const touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const run = () => {
    const changed = window.innerWidth !== w || (!touch && window.innerHeight !== h);
    w = window.innerWidth;
    h = window.innerHeight;
    if (changed) cb();
  };
  window.addEventListener("resize", run, { passive: true });
  return () => window.removeEventListener("resize", run);
}

/** Calls back with visibility, so per-frame work can stop off screen. */
export function whileVisible(el: Element, cb: (on: boolean) => void, rootMargin = "20% 0px"): Cleanup {
  const io = new IntersectionObserver((entries) => cb(entries[entries.length - 1].isIntersecting), { rootMargin });
  io.observe(el);
  return () => io.disconnect();
}

/* The preloader holds <html data-loading>. Entrances wait on these two events. */
const SWEEP = "ds:sweep";
const REVEAL = "ds:reveal";
let swept = false;
const held = () => document.documentElement.dataset.loading !== undefined;

function once(event: string, cb: () => void): Cleanup {
  window.addEventListener(event, cb, { once: true });
  return () => window.removeEventListener(event, cb);
}

export function startSweep() {
  swept = true;
  window.dispatchEvent(new Event(SWEEP));
}
export function release() {
  swept = true;
  delete document.documentElement.dataset.loading;
  window.dispatchEvent(new Event(REVEAL));
}
export function whenSweeping(cb: () => void): Cleanup {
  if (!held() || swept) return cb(), noop;
  return once(SWEEP, cb);
}
export function whenRevealed(cb: () => void): Cleanup {
  if (!held()) return cb(), noop;
  return once(REVEAL, cb);
}
export const isHeld = held;

/** Applies a start state now and tweens away from it later. Use this instead of fromTo on
    anything paused: GSAP can undo a paused fromTo's start state while the page is loading. */
export function enter(tl: gsap.core.Timeline, targets: gsap.TweenTarget, from: gsap.TweenVars, to: gsap.TweenVars, at: number) {
  gsap.set(targets, from);
  tl.to(targets, to, at);
}
