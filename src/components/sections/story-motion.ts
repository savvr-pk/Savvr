import { MOTION, ScrollTrigger, clamp, gsap, noop, onViewport, reducedMotion, shuffle, whileVisible, type Cleanup } from "@/lib/motion";

interface Point { x: number; y: number }

const every = (root: Element, s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

/** Screens the camera rests on the last part before the page moves on. */
const REST = 0.2;
/** Points between two stops. Enough for the curve to look smooth. */
const FINE = 32;

/** A smooth curve through every stop, so the camera never turns a corner. */
function curve(stops: Point[]): Point[] {
  const out: Point[] = [stops[0]];
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, b, c, d] = [stops[i - 1] ?? stops[i], stops[i], stops[i + 1], stops[i + 2] ?? stops[i + 1]];
    const mix = (k: "x" | "y", t: number) =>
      0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
    for (let n = 1; n <= FINE; n++) out.push({ x: mix("x", n / FINE), y: mix("y", n / FINE) });
  }
  return out;
}

/**
 * Scrolling flies a camera across a large canvas, past each part of the story in turn.
 * The camera follows the scroll all the way and never stops or jumps by itself.
 * Where the parts sit is decided in story.css, for each direction and screen shape.
 */
export function initStory(root: HTMLElement): Cleanup {
  if (reducedMotion()) {
    every(root, ".tale-tape").forEach((t) => t.style.setProperty("--peel", "1"));
    return noop;
  }
  const track = root.querySelector<HTMLElement>(".tale-track")!;
  const stage = root.querySelector<HTMLElement>(".tale-stage")!;
  const canvas = root.querySelector<HTMLElement>(".tale-canvas")!;
  const stops = every(root, ".tale-stop");
  const shots = every(root, ".tale-shot").map((el, i) => ({ el, home: { x: 0, y: 0 }, drift: i % 2 ? 0.07 : -0.045 }));
  const { hidden, duration, ease } = MOTION.reveal;

  root.classList.add("is-live");

  /** Centre of an element on the canvas, ignoring transforms. Stops are placed by their centre. */
  const centre = (el: HTMLElement): Point => {
    let x = el.matches(".tale-stop") ? 0 : el.offsetWidth / 2, y = el.matches(".tale-stop") ? 0 : el.offsetHeight / 2;
    for (let n: Element | null = el; n instanceof HTMLElement && n !== canvas; n = n.offsetParent) {
      x += n.offsetLeft;
      y += n.offsetTop;
      if (n !== el && n.matches(".tale-stop")) {
        x -= n.offsetWidth / 2;
        y -= n.offsetHeight / 2;
      }
    }
    return { x, y };
  };

  let path: Point[] = [], lengths: number[] = [], total = 1, w = 1, h = 1, run = 1;
  const measure = () => {
    w = stage.offsetWidth;
    h = stage.offsetHeight;
    path = curve(stops.map(centre));
    lengths = [0];
    for (let i = 1; i < path.length; i++) lengths.push(lengths[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y));
    total = lengths[lengths.length - 1] || 1;
    run = total * (root.dataset.direction === "horizontal" ? 0.8 : 1);
    track.style.setProperty("--tale-run", `${Math.round(run + REST * h)}px`);
    shots.forEach((s) => (s.home = centre(s.el)));
    draw();
  };

  let at = 0;
  const camera = (): Point => {
    const d = at * total;
    let i = lengths.findIndex((l) => l >= d);
    if (i < 1) i = i < 0 ? path.length - 1 : 1;
    const t = clamp((d - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1), 0, 1);
    return { x: path[i - 1].x + (path[i].x - path[i - 1].x) * t, y: path[i - 1].y + (path[i].y - path[i - 1].y) * t };
  };
  /** Moves the canvas, and lets the photos lag or lead a little so they feel closer or further away. */
  const draw = () => {
    const c = camera();
    canvas.style.transform = `translate3d(${(w / 2 - c.x).toFixed(1)}px, ${(h / 2 - c.y).toFixed(1)}px, 0)`;
    for (const { el, home, drift } of shots) {
      const x = clamp((home.x - c.x) / w, -1, 1) * drift * w, y = clamp((home.y - c.y) / h, -1, 1) * drift * h;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    }
  };

  /* ---- Each part writes itself once, as it comes into view ---- */
  const waiting = every(root, ".tale-beat").map((el) => {
    const chars = shuffle(every(el, ".char")), text = el.querySelector<HTMLElement>(".tale-text")!;
    const photos = every(el, ".tale-shot"), tapes = every(el, ".tale-tape");
    gsap.set(chars, { yPercent: hidden });
    gsap.set(text, { autoAlpha: 0, y: 30 });
    gsap.set(photos, { scale: 0 });
    gsap.set(tapes, { "--peel": 0 });
    return {
      el,
      play: () => void gsap.timeline()
        .to(chars, { yPercent: 0, duration, stagger: 0.022, ease }, 0)
        .to(photos, { scale: 1, duration: 0.8, stagger: 0.14, ease: "back.out(1.5)" }, 0.12)
        .to(text, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.25)
        .to(tapes, { "--peel": 1, duration: 0.7, stagger: 0.14, ease: "power2.inOut" }, 0.6),
    };
  });
  const open = () => {
    for (let i = waiting.length - 1; i >= 0; i--) {
      const r = waiting[i].el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.84 || r.left > w * 0.84 || r.bottom < 0 || r.right < 0) continue;
      waiting[i].play();
      waiting.splice(i, 1);
    }
  };

  let visible = false;
  const tick = (_: number, ms: number) => {
    if (!visible) return;
    const goal = clamp(-track.getBoundingClientRect().top / run, 0, 1);
    if (goal !== at) {
      at += (goal - at) * (1 - Math.exp(-12 * Math.min(ms / 1000, 0.1)));
      if (Math.abs(goal - at) < 0.0002) at = goal;
      draw();
    }
    if (waiting.length) open();
  };

  measure();
  let dead = false;
  void document.fonts.ready.then(() => {
    if (dead) return;
    measure();
    ScrollTrigger.refresh();
  });
  gsap.ticker.add(tick);
  const offs = [onViewport(measure), whileVisible(root, (on) => (visible = on), "0px")];
  return () => {
    dead = true;
    offs.forEach((f) => f());
    gsap.ticker.remove(tick);
    root.classList.remove("is-live");
    track.style.removeProperty("--tale-run");
    canvas.style.transform = "";
    shots.forEach(({ el }) => (el.style.translate = ""));
  };
}
