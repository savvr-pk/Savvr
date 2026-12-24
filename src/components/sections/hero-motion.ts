import { trackPointer } from "@/lib/effects";
import {
  MOTION, clamp, gsap, noop, onViewport, reducedMotion, shuffle, whenRevealed, whenSweeping, whileVisible, type Cleanup,
} from "@/lib/motion";
import { SOUNDS, playOnce } from "@/lib/sound";
import type { PeelLogo } from "@/lib/three/peel-logo";

const every = (root: Element, s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

/** Headline letters rise, then the lines under it follow. */
export function initHeroCopy(root: HTMLElement): Cleanup {
  root.dataset.reveal = "live";
  if (reducedMotion()) return noop;
  const { hidden, duration, stagger, delay, ease } = MOTION.reveal;
  // The headline is in the page twice, for wide and tall screens. Only one is shown.
  const sets = [".hero-kicker .char", ".hero-title-wide .char", ".hero-title-tall .char"].map((s) => every(root, s));
  gsap.set(sets.flat(), { yPercent: hidden });
  const rises = sets.map((chars) => gsap.to(shuffle(chars), { yPercent: 0, duration, stagger, ease, delay, paused: true }));
  const pitch = every(root, ".hero-pitch > *");
  gsap.set(pitch, { autoAlpha: 0, y: 34 });
  const extras = gsap.to(pitch, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09, ease: "back.out(1.6)", delay: 0.75, paused: true });
  return whenRevealed(() => {
    rises.forEach((r) => r.play());
    extras.play();
  });
}

/** The bag pops up from below, then leans a little toward the pointer. */
export function initHeroBag(root: HTMLElement): Cleanup {
  const bag = root.querySelector<HTMLElement>(".hero-bag")!;
  const img = bag.querySelector("img")!;
  if (reducedMotion()) return noop;
  gsap.set(bag, { yPercent: 45, scale: 0.82 });
  const pop = gsap.to(bag, { yPercent: 0, scale: 1, duration: 1.2, ease: "back.out(1.5)", paused: true });
  const lean = gsap.quickTo(img, "rotation", { duration: 0.9, ease: "power3.out" });
  const offs = [
    whenSweeping(() => void pop.play()),
    trackPointer((x) => {
      const b = bag.getBoundingClientRect();
      if (b.bottom > 0) lean(3.2 * clamp((x - b.left - b.width / 2) / (window.innerWidth / 2), -1, 1));
    }),
  ];
  return () => offs.forEach((f) => f());
}

/** The logo arrives as a sticker with one corner still curled up, then presses itself flat.
    The curl is WebGL and only exists until the sticker is down. */
export function initHeroLogo(root: HTMLElement): Cleanup {
  const img = root.querySelector<HTMLImageElement>(".hero-mark")!;
  if (reducedMotion()) return noop;
  gsap.set(img, { autoAlpha: 0 });

  const stage = document.createElement("div");
  stage.className = "hero-logo-stage";
  stage.setAttribute("aria-hidden", "true");
  root.append(stage);

  let logo: PeelLogo | null = null;
  let dead = false;
  let stick: gsap.core.Timeline | null = null;
  const draw = (t: number) => logo?.frame(t);
  const settle = () => {
    stick?.kill();
    gsap.ticker.remove(draw);
    logo?.dispose();
    logo = null;
    stage.remove();
    gsap.set(img, { autoAlpha: 1, clearProps: "transform" });
  };

  const ready = Promise.all([import("@/lib/three/peel-logo"), img.decode(), document.fonts.ready])
    .then(([m]) => {
      if (dead) return;
      const back = getComputedStyle(document.documentElement).getPropertyValue("--logo-back").trim();
      logo = m.createPeelLogo(stage, img, back || "#f7d000");
      if (!logo) return;
      logo.amount = 0.62;
      gsap.set(stage, { y: -img.getBoundingClientRect().bottom - window.scrollY - 40 });
    })
    .catch(() => {});

  const offs = [
    onViewport(() => stage.isConnected && settle()),
    whenRevealed(() => void ready.then(() => {
      if (dead || !stage.isConnected) return;
      if (!logo) {
        // No WebGL: the flat logo pops in instead.
        settle();
        stick = gsap.timeline().from(img, { scale: 0, duration: 0.8, ease: "back.out(1.8)" });
        return;
      }
      gsap.ticker.add(draw);
      stick = gsap.timeline({ onComplete: settle })
        .to(stage, { y: 0, duration: 0.9, ease: "back.out(1.3)" }, 0.2)
        .call(() => playOnce(SOUNDS.press), undefined, 1.75)
        .to(logo, { amount: 0, duration: 0.6, ease: "power2.inOut" }, 1.35);
    })),
    whileVisible(root, (on) => void (!on && stick && settle())),
  ];
  return () => {
    dead = true;
    offs.forEach((f) => f());
    settle();
  };
}
