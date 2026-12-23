import { bodyLines, chipFlip, trackPointer } from "@/lib/effects";
import { MOTION, ScrollTrigger, canHover, clamp, gsap, onViewport, reducedMotion, whenRevealed, type Cleanup } from "@/lib/motion";
import { LETTER_SLOTS, rupees, setWordVars } from "@/lib/lettering";
import { SOUNDS, playOnce } from "@/lib/sound";
import type { Bag } from "@/types/content";

/* Order of a bag change, in seconds:
   0     halo closes, letters dip, the bag turns to its edge
   0.12  orbit rotates, photos and chips leave
   0.75  colour sweeps down the stage, letters rise in the new colour, halo opens
   1.6   chips and copy return */
const SWEEP_AT = 0.75;
const SWEEP = 0.85;
/** Section curve height over width, from the SVG in tokens.css. */
const CURVE = 150.5 / 1456;

type Art = (id: string) => string;
type Shots = (id: string) => string[];

export function initSlider(root: HTMLElement, bags: Bag[], art: Art, photos: Shots): Cleanup {
  const one = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const every = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));
  const still = reducedMotion();
  const { word, body } = MOTION;

  const track = one(".orbit-track");
  const rolls = every<HTMLButtonElement>(".orbit-track button");
  const rings = every(".orbit-ring");
  const the = every(".top-title i");
  const glyphs = every(".bottom-title .glyph i");
  const lettering = one(".bottom-title");
  const visual = one(".key-visual"), bagImg = one<HTMLImageElement>(".key-visual img");
  const price = one(".price-sticker"), pays = one(".price-sticker strong"), worth = one(".price-sticker span");
  const small = one(".stage-small");
  const shots = every(".middle .showcase");
  const strips = every(".showcase-tape");
  const left = one(".left"), copy = one(".subtext .h5"), chipBox = one(".tag");
  const chip = one(".subhead:not(.subhead--next)"), chipNext = one(".subhead--next");
  const overlay = one(".bg-overlay"), base = one(".bg-layer--base"), next = one(".bg-layer--next");
  const paint = one(".sweep-paint"), inner = one(".sweep-inner");
  const nav = one(".bag-nav"), hint = one(".orbit-hint"), cta = one(".explore-button"), ctaText = one(".button-text");
  const heading = one("h2.sr-only");

  let current = 0;
  let change: gsap.core.Timeline | null = null;
  const orbit = { angle: 180 };

  /* Word masks slide inside their box; letters move as a whole. */
  const dip = (el: HTMLElement) => el.offsetHeight + 2;
  const setMask = (el: HTMLElement, y: number) => (el.style.maskPosition = `0px ${y}px`);
  const setLetter = (el: HTMLElement, y: number) => gsap.set(el, { y });

  const layoutOrbit = () => {
    const r = track.offsetWidth / 2;
    rolls.forEach((b, i) => {
      const a = ((i * 360) / rolls.length + orbit.angle) * (Math.PI / 180);
      gsap.set(b, { x: Math.cos(a) * r, y: Math.sin(a) * r });
    });
  };
  const markActive = () => rolls.forEach((b, i) => {
    b.classList.toggle("is-active", i === current);
    b.setAttribute("aria-pressed", String(i === current));
    b.style.zIndex = i === current ? "2" : "1";
  });
  const palette = (el: HTMLElement, p: Bag) => (el.dataset.bag = p.id);
  const wordColour = (p: Bag) => getComputedStyle(rolls[bags.indexOf(p)]).getPropertyValue("--word").trim();
  const slots = every(".bottom-title .glyph");
  const setWord = (p: Bag) => {
    const { word: whole, letters } = setWordVars(p.word);
    for (const [name, value] of Object.entries(whole)) lettering.style.setProperty(name, String(value));
    for (let i = 0; i < LETTER_SLOTS; i++) {
      slots[i].hidden = !letters[i];
      for (const [name, value] of Object.entries(letters[i] ?? {})) slots[i].style.setProperty(name, String(value));
    }
    heading.textContent = `The ${p.word.toLowerCase()} bag`;
  };
  const setShot = (p: Bag, i: number) => (shots[i].querySelector<HTMLImageElement>(":scope > img")!.src = photos(p.id)[i]);
  const setPrice = (p: Bag) => {
    palette(price, p);
    pays.textContent = rupees(p.price);
    worth.textContent = `worth ${rupees(p.worth)}`;
  };
  let chips: HTMLElement[] = [];
  let words: HTMLElement[] = [];
  const setText = (p: Bag) => {
    palette(left, p);
    chipBox.replaceChildren(...p.tags.map((t) => Object.assign(document.createElement("p"), { className: "h6", textContent: t })));
    chips = every(".tag .h6");
    chips.forEach((c) => gsap.set(c, { rotation: parseFloat(getComputedStyle(c).getPropertyValue("--rot")) || 0 }));
    copy.replaceChildren(...p.copy.split(" ").flatMap((w, i) => {
      const clip = document.createElement("span"), rise = document.createElement("span");
      clip.className = "body-clip";
      rise.className = "body-rise";
      rise.textContent = w;
      clip.append(rise);
      return i ? [" ", clip] : [clip];
    }));
    words = every(".subtext .body-rise");
    gsap.set(words, { y: 0, yPercent: still ? 0 : body.hidden });
  };
  const offLeft = () => -(left.getBoundingClientRect().right + 40);

  const chipsIn = (tl: gsap.core.Timeline, at: number) => {
    chips.forEach((c, i) => tl.to(c, { x: 0, duration: 0.5, ease: "power3.out" }, at + 0.07 * i));
    bodyLines(words).forEach((line, i) => tl.to(line, { yPercent: 0, duration: body.duration, ease: body.ease }, at + i * body.stagger));
  };

  /** Time at which the colour sweep passes an element. */
  const sweptAt = (el: HTMLElement) => {
    const o = overlay.getBoundingClientRect(), arc = o.width * CURVE;
    const reach = clamp((el.getBoundingClientRect().bottom - o.top + arc) / (o.height + arc), 0, 1);
    return SWEEP_AT + SWEEP * (1 - Math.sqrt(1 - reach)); // inverse of power2.out, near enough
  };

  /** Letters drop out, change colour, then rise once the sweep has passed. */
  const reletter = (tl: gsap.core.Timeline, els: HTMLElement[], set: (el: HTMLElement, y: number) => void, stagger: number, at: number, rise: number, colour: string, swap?: () => void) => {
    els.forEach((el, i) => {
      const s = { y: 0 };
      tl.to(s, {
        y: () => dip(el), duration: word.down, ease: "power2.in",
        onUpdate: () => void set(el, s.y),
        onComplete: () => {
          el.style.setProperty("--word-colour", colour);
          if (i === els.length - 1) swap?.();
        },
      }, at + i * stagger);
      tl.to(s, {
        y: 0, duration: word.up, ease: "power3.out", onUpdate: () => void set(el, s.y),
        onStart: () => { s.y = dip(el); },
      }, Math.max(rise, at + els.length * stagger + word.down + 0.07) + i * stagger);
    });
  };

  function go(index: number) {
    if (index === current) return;
    change?.progress(1).kill();
    const p = bags[index];
    current = index;
    playOnce(SOUNDS.swish);
    markActive();
    const turn = ((((180 - (index * 360) / rolls.length - orbit.angle) % 360) + 540) % 360) - 180;
    const colour = wordColour(p);

    if (still) {
      orbit.angle += turn;
      layoutOrbit();
      gsap.set(rings, { scale: 0, opacity: 0 });
      gsap.set(rings[index], { scale: 1, opacity: 1 });
      [base, chip, nav, hint, small].forEach((el) => palette(el, p));
      [...the, ...glyphs].forEach((el) => el.style.setProperty("--word-colour", colour));
      setWord(p);
      setText(p);
      shots.forEach((_, i) => setShot(p, i));
      setPrice(p);
      bagImg.src = art(p.id);
      return;
    }

    const tl = (change = gsap.timeline());
    tl.to(rings, { scale: 0, opacity: 0, duration: 0.46, ease: "back.in(0.9)" }, 0);
    tl.to(orbit, { angle: orbit.angle + turn, duration: 0.85, ease: "sine.inOut", onUpdate: layoutOrbit }, 0.12);
    tl.to(rings[index], { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.6)" }, SWEEP_AT);

    // Colour sweep. .sweep-paint carries a recoloured chip so it changes exactly at the edge.
    const s = { p: 0 };
    let travel = 0;
    tl.to(s, {
      p: 1, duration: SWEEP, ease: "power2.out",
      onStart() {
        const { width, height } = overlay.getBoundingClientRect();
        travel = height + width * CURVE + 2;
        palette(next, p);
        palette(chipNext, p);
        next.style.background = "var(--bg)";
        for (const el of [next, paint]) {
          el.style.height = `${travel}px`;
          el.style.setProperty("--arc-h", `${width * CURVE}px`);
        }
        inner.style.height = `${height}px`;
      },
      onUpdate() {
        const y = (s.p - 1) * travel;
        next.style.transform = paint.style.transform = `translateY(${y}px)`;
        inner.style.transform = `translateY(${-y}px)`;
      },
      onComplete() {
        palette(base, p);
        palette(chip, p);
        next.style.transform = paint.style.transform = "translateY(-100%)";
      },
    }, SWEEP_AT);
    tl.call(() => void palette(hint, p), undefined, sweptAt(hint));
    tl.call(() => void palette(nav, p), undefined, sweptAt(nav));
    tl.call(() => void palette(small, p), undefined, sweptAt(small));

    reletter(tl, the, setMask, word.topStagger, 0, sweptAt(one(".top-title")) + 0.06, colour);
    reletter(tl, glyphs, setLetter, word.bottomStagger, 0.06, sweptAt(lettering) + 0.06, colour, () => {
      setWord(p);
      glyphs.forEach((g) => setLetter(g, dip(g)));
    });

    // The bag turns edge-on, is swapped, and turns back. Its price sticker pops off and on.
    tl.to(visual, { rotationY: 90, duration: 0.45, ease: "power2.in" }, 0.1);
    tl.call(() => void (bagImg.src = art(p.id)), undefined, 0.55);
    tl.fromTo(visual, { rotationY: -90 }, { rotationY: 0, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, 0.56);
    tl.to(price, { scale: 0, rotation: -40, duration: 0.28, ease: "back.in(1.6)" }, 0);
    tl.call(() => setPrice(p), undefined, 0.8);
    tl.to(price, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(2)" }, 1.15);

    shots.forEach((shot, i) => {
      const at = 0.18 + 0.26 * i;
      tl.to(shot, { rotationY: 90, z: -55, duration: 0.39, ease: "power2.in" }, at);
      tl.call(() => setShot(p, i), undefined, at + 0.39);
      tl.fromTo(shot, { rotationY: -90, z: -55 }, { rotationY: 0, z: 0, duration: 0.39, ease: "power2.out", immediateRender: false }, at + 0.39);
    });

    const x = offLeft();
    chips.forEach((c, i) => tl.to(c, { x, duration: 0.34, ease: "power2.in" }, 0.12 + 0.07 * i));
    bodyLines(words).forEach((line, i) => tl.to(line, { yPercent: body.hidden, duration: 0.26, ease: "power2.in" }, 0.12 + 0.05 * i));
    tl.call(() => {
      setText(p);
      gsap.set(chips, { x });
      const back = gsap.timeline();
      chipsIn(back, 0);
      tl.add(back, 1.6);
    }, undefined, 0.75);
  }

  /* ---- first paint ---- */
  gsap.set(rolls, { xPercent: -50, yPercent: -50 });
  gsap.set(rings, { scale: 0, opacity: 0 });
  gsap.set([...shots, visual], { transformPerspective: 900 });
  shots.forEach((s) => gsap.set(s, { rotation: parseFloat(getComputedStyle(s).getPropertyValue("--rot")) || 0 }));
  layoutOrbit();
  markActive();
  const first = bags[0];
  [chip, nav, hint, small, price].forEach((el) => palette(el, first));
  [...the, ...glyphs].forEach((el) => el.style.setProperty("--word-colour", wordColour(first)));
  setText(first);

  const offs: Cleanup[] = [];
  if (still) {
    track.classList.add("is-ready");
    gsap.set(rings[0], { scale: 1, opacity: 1 });
    strips.forEach((s) => s.style.setProperty("--peel", "1"));
  } else {
    the.forEach((el) => setMask(el, dip(el)));
    glyphs.forEach((el) => setLetter(el, dip(el)));
    gsap.set(chips, { x: offLeft() });
    gsap.set(shots, { rotationY: -90, z: -55 });
    strips.forEach((s) => s.style.setProperty("--peel", "0"));
    gsap.set(cta, { autoAlpha: 0, scale: 0, y: 0.022 * window.innerWidth });
    gsap.set(ctaText, { yPercent: 115 });
    gsap.set(price, { scale: 0, rotation: -40 });
    const flip = chipFlip(chip);
    offs.push(() => flip.kill());
    ScrollTrigger.create({ trigger: chip, start: "top 88%", once: true, onEnter: () => offs.push(whenRevealed(() => flip.play())) });

    const arrive = () => {
      track.classList.add("is-ready");
      const tl = (change = gsap.timeline());
      const rise = (els: HTMLElement[], set: (el: HTMLElement, y: number) => void, at: number, stagger: number) =>
        els.forEach((el, i) => {
          const s = { y: dip(el) };
          tl.to(s, { y: 0, duration: word.up, ease: "power3.out", onUpdate: () => void set(el, s.y) }, at + i * stagger);
        });
      rise(the, setMask, 0.1, word.topStagger);
      rise(glyphs, setLetter, 0.26, word.bottomStagger);
      chipsIn(tl, 0.2);
      tl.to(shots, { rotationY: 0, z: 0, duration: 0.39, ease: "power2.out", stagger: 0.26 }, 0.22);
      tl.to(rings[0], { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.6)" }, 0.4);
      tl.set(cta, { autoAlpha: 1 }, 0.6);
      tl.to(cta, { scale: 1, duration: 0.52, ease: "back.out(2.4)" }, 0.6);
      tl.to(cta, { y: 0, duration: 0.68, ease: "back.out(1.9)" }, 0.6);
      tl.to(ctaText, { yPercent: 0, duration: 0.5, ease: "power3.out" }, 0.76);
      tl.to(price, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(2)" }, 0.9);
      tl.to(strips, { "--peel": 1, duration: 0.62, ease: "power2.out", stagger: 0.26 }, 0.69);
    };
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      io.disconnect();
      arrive();
    }, { rootMargin: "0px 0px -45% 0px" });
    io.observe(root);
    offs.push(() => io.disconnect());
  }

  /* ---- input ---- */
  const ac = new AbortController();
  const step = (d: number) => (current + d + rolls.length) % rolls.length;
  rolls.forEach((b, i) => b.addEventListener("click", () => go(i), { signal: ac.signal }));
  nav.querySelectorAll<HTMLElement>("button").forEach((b) => b.addEventListener("click", () => go(step(Number(b.dataset.step))), { signal: ac.signal }));
  track.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    go(step(e.key === "ArrowRight" ? 1 : -1));
    rolls[current].focus();
  }, { signal: ac.signal });

  /* The bag leans toward the pointer. */
  if (!still && canHover()) {
    const move = { duration: 0.6, ease: "power3.out" };
    const x = gsap.quickTo(bagImg, "x", move), y = gsap.quickTo(bagImg, "y", move), turn = gsap.quickTo(bagImg, "rotation", move);
    offs.push(trackPointer((px, py) => {
      const b = visual.getBoundingClientRect();
      if (b.bottom < 0 || b.top > window.innerHeight) return;
      const dx = clamp((px - b.left - b.width / 2) / window.innerWidth, -0.5, 0.5);
      const dy = clamp((py - b.top - b.height / 2) / window.innerHeight, -0.5, 0.5);
      x(-0.12 * b.width * dx);
      y(-0.08 * b.height * dy);
      turn(6 * dx);
    }));
  }

  /* On wide, short screens the whole stage lifts so nothing is cut off. */
  const fit = () => {
    const w = window.innerWidth, h = window.innerHeight;
    root.style.setProperty("--slide-lift", `${-clamp(0.36 * w - 0.576 * h, 0, 0.036 * w).toFixed(1)}px`);
    layoutOrbit();
  };
  fit();
  offs.push(onViewport(fit));
  // Fetch the other bags' images ahead of the first click.
  const warm = bags.slice(1).flatMap((p) => [art(p.id), ...photos(p.id)]).map((src) => Object.assign(new Image(), { src }));

  return () => {
    ac.abort();
    change?.kill();
    offs.forEach((f) => f());
    warm.length = 0;
  };
}
