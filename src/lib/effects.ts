import {
  MOTION, ScrollTrigger, canHover, clamp, docTop, gsap, noop, onViewport, reducedMotion, shuffle,
  whenRevealed, whileVisible, type Cleanup,
} from "./motion";

const all = (root: Element, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));

/** Tape strips marked data-peel="scroll" press down as they travel up the screen. */
export function initPeel(root: HTMLElement): Cleanup {
  const strips = all(root, "[data-peel=scroll]").map((el) => ({ el, from: 0, to: 1, at: -1 }));
  if (!strips.length || reducedMotion()) return noop;
  const ease = gsap.parseEase("power1.inOut");
  const measure = () => {
    for (const s of strips) {
      const top = docTop(s.el);
      s.from = top - window.innerHeight * parseFloat(s.el.dataset.peelIn ?? "0.92");
      s.to = Math.max(s.from + 1, top + s.el.offsetHeight / 2 - window.innerHeight * 0.46);
    }
  };
  let visible = true;
  const tick = () => {
    if (!visible) return;
    for (const s of strips) {
      const p = ease(clamp((window.scrollY - s.from) / (s.to - s.from), 0, 1));
      if (Math.abs(p - s.at) < 0.001) continue;
      s.at = p;
      s.el.style.setProperty("--peel", p.toFixed(3));
    }
  };
  measure();
  const ro = new ResizeObserver(measure);
  ro.observe(document.body);
  const offs = [onViewport(measure), whileVisible(root, (on) => (visible = on))];
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    ro.disconnect();
    offs.forEach((f) => f());
  };
}

/** Handwritten notes: two pen rules are drawn, then the text is written letter by letter. */
export function initHandNotes(root: HTMLElement): Cleanup {
  if (reducedMotion()) return noop;
  const offs = all(root, ".hand-note").map((note) => {
    const x = note.querySelector<SVGElement>(".hand-rule--x");
    const y = note.querySelector<SVGElement>(".hand-rule--y");
    if (!x || !y) return noop;
    const speed = parseFloat(getComputedStyle(note).getPropertyValue("--hand-draw")) || 1;
    const lines = all(note, ".hand-line").map((l) => all(l, "span"));
    const { rule, lift, char, lineBreak } = MOTION.hand;
    const w = x.getBoundingClientRect().width;
    const h = y.getBoundingClientRect().height;
    const total = w + h || 1;
    const tl = gsap.timeline({ paused: true });
    gsap.set(x, { scaleX: 0 });
    gsap.set(y, { scaleY: 0 });
    tl.to(x, { scaleX: 1, duration: (rule * speed * w) / total, ease: "none" }, 0);
    tl.to(y, { scaleY: 1, duration: (rule * speed * h) / total, ease: "none" });
    let at = tl.duration() + lift * speed;
    lines.forEach((chars, i) => {
      if (i) at += lineBreak * speed;
      for (const c of chars) {
        tl.set(c, { visibility: "visible" }, at);
        at += char * speed;
      }
    });
    gsap.set(lines.flat(), { visibility: "hidden" });
    let io: IntersectionObserver | null = null;
    const off = whenRevealed(() => {
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause(0)), { rootMargin: "0px 0px -22% 0px" });
      io.observe(note);
    });
    return () => {
      off();
      io?.disconnect();
      tl.kill();
      gsap.set([x, y, ...lines.flat()], { clearProps: "transform,visibility" });
    };
  });
  return () => offs.forEach((f) => f());
}

/** Headline letters lean away from the pointer and spring back when it leaves. */
export function initPoke(root: HTMLElement, selector: string): Cleanup {
  const box = root.querySelector<HTMLElement>(selector);
  if (!box || reducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return noop;
  const chars = all(box, ".char");
  let homes: { x: number; y: number }[] | null = null;
  let size = 16;
  let frame = 0;
  let live: { el: HTMLElement; i: number }[] = [];
  let pointer = { x: 0, y: 0 };

  const apply = () => {
    frame = 0;
    if (!homes) {
      // Only letters whose entrance has finished may be moved.
      live = chars
        .map((el, i) => ({ el, i }))
        .filter(({ el }) => !gsap.isTweening(el) && Number(gsap.getProperty(el, "yPercent")) === 0);
      if (!live.length) return;
      const b = box.getBoundingClientRect();
      size = parseFloat(getComputedStyle(box).fontSize) || 16;
      homes = chars.map((c) => {
        const r = c.parentElement!.getBoundingClientRect();
        return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2 };
      });
      live.forEach(({ el }) => (el.parentElement!.style.overflow = "visible"));
    }
    const b = box.getBoundingClientRect();
    const px = pointer.x - b.left;
    const py = pointer.y - b.top;
    for (const { el, i } of live) {
      const t = clamp(1 - Math.hypot(px - homes[i].x, py - homes[i].y) / (0.8 * size), 0, 1);
      const pull = t * t * (3 - 2 * t);
      gsap.to(el, {
        y: -0.08 * size * pull,
        rotate: -11 * pull * clamp((px - homes[i].x) / (0.4 * size), -1, 1),
        scale: 1 + 0.08 * pull,
        transformOrigin: "50% 100%",
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };
  const move = (e: PointerEvent) => {
    pointer = { x: e.clientX, y: e.clientY };
    frame ||= requestAnimationFrame(apply);
  };
  const leave = () => {
    if (!homes) return;
    homes = null;
    const els = live.map((l) => l.el);
    gsap.to(els, {
      y: 0, rotate: 0, scale: 1, duration: 0.9, ease: "elastic.out(1, 0.45)",
      stagger: { each: 0.014, from: "center" }, overwrite: "auto",
      onComplete: () => els.forEach((el) => (el.parentElement!.style.overflow = "")),
    });
  };
  box.addEventListener("pointermove", move);
  box.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(frame);
    box.removeEventListener("pointermove", move);
    box.removeEventListener("pointerleave", leave);
    chars.forEach((c) => (c.parentElement!.style.overflow = ""));
  };
}

/** Groups word spans into the visual lines they wrapped onto. */
export function bodyLines(words: HTMLElement[]): HTMLElement[][] {
  const lines: HTMLElement[][] = [];
  let last = -Infinity;
  for (const w of words) {
    const top = w.parentElement!.offsetTop;
    if (top - last > 4) lines.push([]);
    last = Math.max(last, top);
    lines[lines.length - 1].push(w);
  }
  return lines;
}

/** Body copy rises line by line, once. */
export function initBodyReveal(root: HTMLElement): Cleanup {
  if (reducedMotion()) return noop;
  const { hidden, duration, stagger, ease, start } = MOTION.body;
  const triggers: ScrollTrigger[] = [];
  const copies = all(root, ".body-copy");
  copies.forEach((copy) => {
    const words = all(copy, ".body-rise");
    copy.dataset.reveal = "live";
    gsap.set(words, { yPercent: hidden });
    triggers.push(
      ScrollTrigger.create({
        trigger: copy, start, once: true,
        onEnter: () => bodyLines(words).forEach((line, i) => gsap.to(line, { yPercent: 0, duration, ease, delay: i * stagger })),
      }),
    );
  });
  return () => triggers.forEach((t) => t.kill());
}

/** Letters rise in random order when the section arrives. */
export function initHeadline(root: HTMLElement, selector: string, start: string, stagger: number): Cleanup {
  root.dataset.reveal = "live";
  if (reducedMotion()) return noop;
  const { hidden, duration, ease } = MOTION.reveal;
  const chars = shuffle(all(root, selector));
  gsap.set(chars, { yPercent: hidden });
  const tween = gsap.to(chars, { yPercent: 0, duration, stagger, ease, paused: true });
  const st = ScrollTrigger.create({ trigger: root, start, once: true, onEnter: () => tween.play() });
  return () => {
    st.kill();
    tween.kill();
  };
}

export function chipFlip(el: HTMLElement, delay = 0) {
  const { from, perspective, duration, ease } = MOTION.chip;
  gsap.set(el, { autoAlpha: 0, rotateY: from, transformPerspective: perspective });
  return gsap.to(el, { autoAlpha: 1, rotateY: 0, duration, ease, delay, paused: true });
}

/** Elements with data-parallax drift against the scroll, eased. */
export function initParallax(root: HTMLElement): Cleanup {
  if (reducedMotion()) return noop;
  const items = all(root, "[data-parallax]").map((el) => ({
    el, factor: Number(el.dataset.parallax), ease: Number(el.dataset.parallaxEase ?? 6), centre: 0, y: NaN,
  }));
  let visible = true;
  const measure = () => items.forEach((i) => (i.centre = docTop(i.el) + i.el.offsetHeight / 2));
  const tick = (_: number, dt: number) => {
    if (!visible) return;
    const mid = window.scrollY + window.innerHeight / 2;
    for (const i of items) {
      const target = (mid - i.centre) * i.factor;
      i.y = Number.isNaN(i.y) ? target : i.y + (target - i.y) * (1 - Math.exp(-i.ease * Math.min(dt / 1000, 0.1)));
      i.el.style.transform = `translate3d(0, ${Math.round(2 * i.y) / 2}px, 0)`;
    }
  };
  measure();
  const ro = new ResizeObserver(measure);
  ro.observe(root);
  const offs = [onViewport(measure), whileVisible(root, (on) => (visible = on))];
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    ro.disconnect();
    offs.forEach((f) => f());
  };
}

/** Pointer position, updated passively. Shared by the 3D scenes. */
export function trackPointer(cb: (x: number, y: number) => void): Cleanup {
  if (!canHover()) return noop;
  const move = (e: PointerEvent) => cb(e.clientX, e.clientY);
  window.addEventListener("pointermove", move, { passive: true });
  return () => window.removeEventListener("pointermove", move);
}
