import { ScrollTrigger, clamp, gsap, noop, onViewport, reducedMotion, shuffle, whileVisible, type Cleanup } from "@/lib/motion";
import type { Direction } from "@/types/content";

/** Lengths of each part of the scroll, in screens. */
const PACE = { intro: 0.12, move: 0.8, rest: 0.5, zoom: 1, end: 0.55 };
/** Scrolling this long after the last movement counts as standing still, in ms. */
const STILL = 260;

interface Box { x: number; y: number; w: number; h: number }

const every = (root: Element, s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

/**
 * Plays the steps one screen at a time, then zooms out to all three.
 *
 * The page is laid out as the overview. Adding .is-live switches it to one full screen per step.
 * Both layouts are measured, and every piece moves from its place in the second to its place in the first.
 *
 * Once the overview has been seen it stays. The steps only play again after scrolling back above
 * the section, so on the way up there are no empty screens to get through.
 */
export function initHow(root: HTMLElement, direction: Direction): Cleanup {
  if (reducedMotion()) {
    root.querySelectorAll<HTMLElement>(".how-tape").forEach((t) => t.style.setProperty("--peel", "1"));
    return noop;
  }
  const track = root.querySelector<HTMLElement>(".how-track")!;
  const stage = root.querySelector<HTMLElement>(".how-stage")!;
  const head = root.querySelector<HTMLElement>(".how-head")!;
  const steps = every(root, ".how-step").map((el) => ({
    el,
    card: el.querySelector<HTMLElement>(".how-card")!,
    pieces: every(el, ".how-number, .how-title, .how-text, .how-photo"),
    photo: el.querySelector<HTMLElement>(".how-photo")!,
    tape: el.querySelector<HTMLElement>(".how-tape")!,
    food: every(el, ".how-food"),
    chars: shuffle(every(el, ".char")),
  }));
  const axis = direction === "vertical" ? "y" : "x";
  const { intro, move, rest, zoom, end } = PACE;
  const zoomAt = intro + steps.length * (move + rest);
  const total = zoomAt + zoom + end;

  /** Place inside the stage, ignoring transforms. */
  const boxOf = (el: HTMLElement): Box => {
    let x = 0, y = 0;
    for (let n: Element | null = el; n instanceof HTMLElement && n !== stage; n = n.offsetParent) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };

  let tl: gsap.core.Timeline | null = null;
  let at = 0;
  let seen = false;

  function build() {
    tl?.revert();
    root.classList.remove("is-live");
    const all = [head, ...steps.flatMap((s) => [s.card, ...s.pieces])];
    const small = new Map(all.map((el) => [el, boxOf(el)]));
    root.classList.add("is-live");
    const big = new Map(all.map((el) => [el, boxOf(el)]));
    const screen = axis === "y" ? stage.offsetHeight : stage.offsetWidth;

    /** Moves an element from its full-screen place to its place in the overview. */
    const shrink = (el: HTMLElement, when: number) => {
      const a = big.get(el)!, b = small.get(el)!;
      tl!.to(el, { x: b.x - a.x, y: b.y - a.y, scale: b.w / a.w, duration: zoom, ease: "power2.inOut" }, when);
    };

    tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
    gsap.set([head, ...steps.flatMap((s) => s.pieces)], { transformOrigin: "0 0" });

    steps.forEach((s, i) => {
      const enters = intro + i * (move + rest), leaves = enters + move + rest;
      const last = i === steps.length - 1;
      tl!.fromTo(s.el, { [axis]: screen }, { [axis]: 0, duration: move, ease: "power1.inOut" }, enters);
      // Every piece is finished before the panel stops, so nothing is half written while it rests.
      tl!.fromTo(s.chars, { yPercent: 130 }, { yPercent: 0, duration: move * 0.3, stagger: (move * 0.25) / s.chars.length, ease: "power3.out" }, enters + move * 0.42);
      tl!.fromTo(s.tape, { "--peel": 0 }, { "--peel": 1, duration: move * 0.35 }, enters + move * 0.65);
      s.food.forEach((f, k) => tl!.fromTo(f, { [axis]: screen * (0.25 + 0.2 * k) }, { [axis]: 0, duration: move, ease: "power2.out" }, enters));
      if (!last) tl!.to(s.el, { [axis]: -screen, duration: move, ease: "power1.inOut" }, leaves);

      // Zoom out: the panels come back from where they went and settle side by side.
      const a = small.get(s.card)!;
      if (!last) tl!.to(s.el, { [axis]: 0, duration: zoom, ease: "power2.inOut" }, zoomAt);
      tl!.to(s.card, { left: a.x, top: a.y, width: a.w, height: a.h, "--flat": 0, duration: zoom, ease: "power2.inOut" }, zoomAt);
      s.pieces.forEach((p) => shrink(p, zoomAt));
      tl!.to(s.food, { scale: 0, duration: zoom * 0.4, ease: "power2.in" }, zoomAt);
      gsap.set(s.el, { transformOrigin: `${a.x + a.w / 2}px ${a.y + a.h / 2}px` });
      tl!.to(s.el, { rotation: [-1.5, 1.1, -1][i % 3], duration: zoom, ease: "power2.inOut" }, zoomAt);
    });
    shrink(head, zoomAt);
    tl.set({}, {}, total);
    tl.time(at);
  }

  const setLong = (long: boolean) => track.style.setProperty("--how-run", String(long ? total : 0));

  /** With the overview seen and the section off screen, the extra scroll length is taken out. */
  const fold = () => {
    const extra = track.offsetHeight - stage.offsetHeight;
    if (extra < 2) return;
    const y = window.scrollY;
    setLong(false);
    window.scrollTo(0, y - extra);
    ScrollTrigger.refresh();
  };
  const unfold = () => {
    seen = false;
    at = 0;
    tl?.time(0);
    setLong(true);
    ScrollTrigger.refresh();
  };

  let visible = false, movedAt = 0, lastY = window.scrollY, touching = false;
  const tick = (_: number, ms: number) => {
    const now = performance.now();
    if (window.scrollY !== lastY) {
      lastY = window.scrollY;
      movedAt = now;
    }
    const top = track.getBoundingClientRect().top;
    if (visible) {
      const run = track.offsetHeight - stage.offsetHeight;
      const goal = run > 1 ? clamp(-top / run, 0, 1) * total : seen ? total : 0;
      const next = seen ? Math.max(goal, zoomAt + zoom) : goal;
      at += (next - at) * (1 - Math.exp(-14 * Math.min(ms / 1000, 0.1)));
      if (Math.abs(next - at) < 0.001) at = next;
      if (at >= zoomAt + zoom - 0.002) seen = true;
      tl!.time(at);
      return;
    }
    if (!seen || touching || now - movedAt < STILL) return;
    if (track.getBoundingClientRect().bottom < 0) fold();
    else if (top > window.innerHeight) unfold();
  };

  const ac = new AbortController();
  for (const [type, on] of [["touchstart", true], ["touchend", false], ["touchcancel", false]] as const)
    window.addEventListener(type, () => (touching = on), { signal: ac.signal, passive: true });

  setLong(true);
  build();
  void document.fonts.ready.then(() => tl && build());
  gsap.ticker.add(tick);
  const offs = [onViewport(build), whileVisible(root, (on) => (visible = on), "0px")];
  return () => {
    ac.abort();
    offs.forEach((f) => f());
    gsap.ticker.remove(tick);
    tl?.revert();
    tl = null;
    gsap.set([head, ...steps.flatMap((s) => [s.el, ...s.pieces])], { clearProps: "transform,transformOrigin" });
    root.classList.remove("is-live");
    track.style.removeProperty("--how-run");
  };
}
