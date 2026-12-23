import { trackPointer } from "@/lib/effects";
import {
  MOTION, clamp, docTop, enter, gsap, isMobile, noop, onViewport, reducedMotion, shuffle, whenRevealed, whenSweeping, whileVisible,
  type Cleanup,
} from "@/lib/motion";
import { SOUNDS, createLoop, playOnce } from "@/lib/sound";
import type { HeroBag } from "@/lib/three/hero-bag";
import type { PeelLogo } from "@/lib/three/peel-logo";
import type { NoteContent } from "@/lib/three/sticky-note";

const every = (root: Element, s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

/** Title, corner label and cardboard copy. */
export function initHeroCopy(root: HTMLElement): Cleanup {
  root.dataset.reveal = "live";
  if (reducedMotion()) {
    gsap.set(root.querySelector(".corner-perf"), { clipPath: "none" });
    return noop;
  }
  const { hidden, duration, stagger, delay, ease } = MOTION.reveal;
  const { corner } = MOTION;
  gsap.set(every(root, ".char"), { yPercent: hidden });

  const title = gsap.to(shuffle(every(root, ".title .char")), { yPercent: 0, duration, stagger, ease, delay, paused: true });
  const pitch = every(root, ".hero-pitch > *");
  gsap.set(pitch, { autoAlpha: 0, y: 34 });
  const extras = gsap.to(pitch, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09, ease: "back.out(1.6)", delay: 0.75, paused: true });
  const label = gsap.timeline({ paused: true, delay: corner.delay });
  enter(label, ".corner-perf", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: corner.perf, ease: "power2.out" }, 0);
  label.to(shuffle(every(root, ".corner-mark .char")), { yPercent: 0, duration, stagger: corner.stagger, ease }, corner.textAt);
  const off = whenRevealed(() => {
    title.play();
    extras.play();
    label.play();
  });

  // Cardboard copy is written by scroll position and never un-writes itself.
  const box = root.querySelector<HTMLElement>(".cardboard-wrapper .h2")!;
  const chars = every(box, ".char");
  const tops = chars.map((c) => c.parentElement!.getBoundingClientRect().top);
  const first = Math.min(...tops), span = Math.max(Math.max(...tops) - first, 1);
  const copy = gsap.timeline({ paused: true });
  chars.forEach((c, i) => copy.to(c, { yPercent: 0, duration, ease }, (tops[i] - first) / span + 0.35 * Math.random()));
  let done = 0;
  const tick = () => {
    if (done >= 1 || !box.offsetHeight) return;
    const vh = window.innerHeight;
    const p = clamp((window.scrollY - (docTop(box) - 0.9 * vh)) / (box.offsetHeight + 0.2 * vh), 0, 1);
    if (p > done) copy.progress((done = p));
  };
  gsap.ticker.add(tick);
  return () => {
    off();
    gsap.ticker.remove(tick);
  };
}

const REST = -16;

/** The bag turns once as you scroll and pulls printed tape down the page, then the tape is cut. */
export function initHeroBag(root: HTMLElement, slogan: string): Cleanup {
  const host = root.querySelector<HTMLElement>(".hero-bag")!;
  const board = root.querySelector<HTMLElement>(".cardboard-wrapper")!;
  const still = reducedMotion();
  const sound = createLoop(SOUNDS.stretch);
  let bag: HeroBag | null = null;
  let dead = false, visible = true;
  let phase: "pull" | "cut" | "done" = "pull";
  let start = 0, origin = 0, full = 0, cutTo = 0, scrolled = 0, pulled = 0, lastPulled = -1, turned = 0;
  const pointer = { x: 0, y: 0, seen: false };
  const sway = { x: 0, yaw: 0, z: 0 };
  let snap: gsap.core.Timeline | null = null;

  const measure = () => {
    const vw = window.innerWidth / 100;
    origin = docTop(host) + host.clientWidth / 2;
    start = origin - window.innerHeight / 2 - 200;
    const boardTop = docTop(board);
    full = Math.min(boardTop + board.offsetHeight + 6.25 * vw, docTop(host) + host.offsetHeight) - origin;
    cutTo = Math.max(boardTop - 4.167 * vw - origin, 0);
  };
  const softMin = (a: number, b: number, k: number) => {
    const h = clamp(0.5 + (0.5 * (b - a)) / k, 0, 1);
    return b * (1 - h) + a * h - k * h * (1 - h);
  };

  const cut = () => {
    phase = "cut";
    sound.set(0);
    playOnce(SOUNDS.press);
    const s = { cut: 0, kick: 0 };
    snap = gsap.timeline({
      onUpdate() {
        bag?.pose(REST + 360 + s.kick, full, s.cut * cutTo);
        bag?.draw();
      },
      onComplete: () => void (phase = "done"),
    })
      .to(s, { cut: 1, duration: 0.7, ease: "power2.in" }, 0)
      .to(s, { kick: 9, duration: 0.16, ease: "power2.out" }, 0)
      .to(s, { kick: 0, duration: 1.1, ease: "elastic.out(1, .4)" }, 0.16);
  };

  /** Slow breathing, plus a lean toward the pointer. */
  const idle = (t: number, dt: number) => {
    const b = host.getBoundingClientRect();
    const px = pointer.seen ? clamp((pointer.x - b.left - b.width / 2) / (window.innerWidth / 2), -1, 1) : 0;
    const py = pointer.seen ? clamp((pointer.y - b.top - b.width / 2) / (window.innerHeight / 2), -1, 1) : 0;
    const k = 1 - Math.exp(-3 * dt);
    sway.yaw += (16 * px - sway.yaw) * k;
    sway.z += (-2.5 * px - sway.z) * k;
    sway.x += (6 * py - sway.x) * k;
    const wave = (period: number, shift = 0) => Math.sin((t * 2 * Math.PI) / period + shift);
    bag!.drift(1.4 * wave(5.1, 1.7) + sway.x, 3.4 * wave(7.3) + sway.yaw, 1.1 * wave(9.7, 0.6) + sway.z);
  };

  const tick = (t: number, ms: number) => {
    if (!bag || !visible || phase === "cut") return;
    const dt = Math.min(ms / 1000, 0.1);
    if (still) bag.pose(REST, 0);
    else {
      idle(t, dt);
      if (phase === "pull") {
        scrolled = Math.max(scrolled, window.scrollY - start, 0);
        const past = Math.max(scrolled - 200, 0);
        const lead = window.scrollY + window.innerHeight - origin - 160;
        pulled = Math.max(pulled, softMin(softMin((3 * past * past) / (past + 250), lead, 250), full, 250), 0);
        const p = full > 0 ? clamp(pulled / full, 0, 1) : 0;
        turned += (p * p * (3 - 2 * p) - turned) * (1 - Math.exp(-9 * dt));
        bag.pose(REST + 360 * turned, pulled);
        const speed = lastPulled < 0 || dt <= 0 ? 0 : clamp((pulled - lastPulled) / dt / 2000, 0, 1);
        lastPulled = pulled;
        sound.set(0.8 * speed, 0.85 + 0.4 * speed);
        if (full > 0 && pulled >= full - 4 && turned > 0.995) cut();
      }
    }
    bag.draw();
  };

  measure();
  const ro = new ResizeObserver(() => {
    measure();
    bag?.resize();
  });
  ro.observe(root);
  gsap.ticker.add(tick);
  const offs = [
    onViewport(measure),
    whileVisible(root, (on) => {
      visible = on;
      if (!on) sound.set(0);
    }, "50% 0px"),
    trackPointer((x, y) => Object.assign(pointer, { x, y, seen: true })),
  ];

  if (!still) gsap.set(host, { y: "13vw", scale: 0.82 });
  const entrance = still ? null : gsap.to(host, { y: 0, scale: 1, duration: 1.3, ease: "back.out(1.5)", paused: true });
  offs.push(whenSweeping(() => entrance?.play()));
  // A flat picture of the bag stands in until the model is ready, and stays if there is no WebGL.
  void Promise.all([import("@/lib/three/hero-bag"), document.fonts.ready])
    .then(([m]) => m.createHeroBag(host, "/savvr/models/bag.glb", slogan))
    .then((b) => {
      if (dead) return b.dispose();
      bag = b;
      host.classList.add("is-live");
      b.resize();
      tick(0, 0);
    })
    .catch(() => {});

  return () => {
    dead = true;
    offs.forEach((f) => f());
    ro.disconnect();
    gsap.ticker.remove(tick);
    snap?.kill();
    sound.stop();
    host.classList.remove("is-live");
    bag?.dispose();
  };
}

/** Logo drops in, then its corner peels. Pressing it sticks the corner back down. */
export function initHeroLogo(root: HTMLElement): Cleanup {
  const img = root.querySelector<HTMLImageElement>(".hero-mark")!;
  if (reducedMotion()) return noop;
  const small = isMobile();
  gsap.set(img, small ? { scale: 0 } : { yPercent: -170 });
  const drop = gsap.to(img, { scale: 1, yPercent: 0, duration: 0.85, delay: 0.45, ease: "back.out(1.6)", paused: true });

  const wrapper = root.querySelector<HTMLElement>(".hero-wrapper")!;
  const top = root.querySelector<HTMLElement>(".top")!;
  const stage = document.createElement("div");
  stage.className = "pl-stage";
  stage.setAttribute("aria-hidden", "true");
  const hit = document.createElement("div");
  hit.className = "pl-hit";
  hit.dataset.cursor = "";
  hit.hidden = true;
  stage.append(hit);
  wrapper.append(stage);

  let logo: PeelLogo | null = null;
  let dead = false, visible = true, timer = 0;
  const build = async () => {
    const { createPeelLogo } = await import("@/lib/three/peel-logo");
    if (dead) return;
    const keep = logo && { amount: logo.amount, wobble: logo.wobble };
    logo?.dispose();
    stage.style.height = `${top.offsetHeight}px`;
    const back = getComputedStyle(root.ownerDocument.documentElement).getPropertyValue("--logo-back").trim();
    logo = createPeelLogo(stage, img, back || "#f7d000");
    if (!logo) return;
    Object.assign(logo, keep);
    const i = img.getBoundingClientRect(), s = stage.getBoundingClientRect();
    Object.assign(hit.style, {
      transform: `translate(${i.left - s.left - 0.15 * i.width}px, ${i.top - s.top - 0.1 * i.height}px)`,
      width: `${1.3 * i.width}px`,
      height: `${1.6 * i.height}px`,
    });
  };
  const show = async () => {
    await img.decode().catch(() => {});
    await build().catch(() => {});
    if (dead || !logo) return;
    img.style.visibility = "hidden";
    hit.hidden = false;
    logo.wobble = 1;
    gsap.to(logo, { amount: 0.6, duration: 1.1, ease: "power3.out" });
  };
  hit.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (!logo) return;
    hit.hidden = true;
    playOnce(SOUNDS.press);
    gsap.to(logo, { amount: 0, wobble: 0, duration: 0.45, ease: "power3.in", overwrite: true });
  });
  const tick = (t: number) => {
    if (visible) logo?.frame(t);
  };
  gsap.ticker.add(tick);
  const offs = [
    whileVisible(stage, (on) => (visible = on)),
    onViewport(() => logo && void build().catch(() => {})),
    whenRevealed(() => {
      drop.play();
      timer = window.setTimeout(show, 1500);
    }),
  ];
  return () => {
    dead = true;
    clearTimeout(timer);
    offs.forEach((f) => f());
    gsap.ticker.remove(tick);
    logo?.dispose();
    stage.remove();
    img.style.visibility = "";
  };
}

/** Paper note that flutters with scroll speed and the pointer. */
export function initHeroNote(root: HTMLElement, content: NoteContent): Cleanup {
  const host = root.querySelector<HTMLElement>(".sticky-note")!;
  const still = reducedMotion();
  let note: ReturnType<typeof import("@/lib/three/sticky-note").createStickyNote> | null = null;
  let dead = false, visible = false;
  let lastY = window.scrollY, wind = 0;
  const pointer = { x: NaN, y: NaN };
  const at = { x: 0, y: 0, near: 0 };
  const tick = (t: number, ms: number) => {
    if (!note || !visible) return;
    const dt = Math.min(ms / 1000, 0.1) || 0.016;
    const gust = Math.min(Math.abs(window.scrollY - lastY) / dt / 1500, 1.2);
    lastY = window.scrollY;
    wind += (gust - wind) * (1 - Math.exp(-(gust > wind ? 9 : 2.5) * dt));
    const to = { x: 0, y: 0, near: 0 };
    if (!Number.isNaN(pointer.x)) {
      const b = host.getBoundingClientRect();
      const dx = (pointer.x - b.left - b.width / 2) / b.width, dy = (pointer.y - b.top - b.height / 2) / b.width;
      Object.assign(to, { x: clamp(1.4 * dx, -1, 1), y: clamp(1.4 * dy, -1, 1), near: Math.max(0, 1 - Math.hypot(dx, dy) / 1.7) });
    }
    const k = 1 - Math.exp(-5 * dt);
    at.x += (to.x - at.x) * k;
    at.y += (to.y - at.y) * k;
    at.near += (to.near - at.near) * k;
    note.frame(t, wind, at.x, at.y, at.near);
  };
  const offs = [
    whileVisible(host, (on) => (visible = on), "25% 0px"),
    trackPointer((x, y) => Object.assign(pointer, { x, y })),
  ];
  const ro = new ResizeObserver(() => note?.resize());
  ro.observe(host);
  void import("@/lib/three/sticky-note")
    .then((m) => {
      if (dead) return;
      note = m.createStickyNote(host, content);
      if (still) note.frame(0);
      else gsap.ticker.add(tick);
    })
    .catch(() => {});
  return () => {
    dead = true;
    offs.forEach((f) => f());
    ro.disconnect();
    gsap.ticker.remove(tick);
    note?.dispose();
  };
}
