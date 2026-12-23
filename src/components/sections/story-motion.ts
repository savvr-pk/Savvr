import { chipFlip } from "@/lib/effects";
import { MOTION, ScrollTrigger, clamp, gsap, noop, reducedMotion, screenLarge, shuffle, type Cleanup } from "@/lib/motion";

interface Point { x: number; y: number }
/** closes: the camera has finished with a row here. */
interface Stop extends Point { closes: boolean }

const every = (root: Element, s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

export function initStory(root: HTMLElement): Cleanup {
  root.dataset.reveal = "live";
  if (reducedMotion()) {
    every(root, ".giant-tape").forEach((t) => t.style.setProperty("--peel", "1"));
    return noop;
  }
  const { reveal, story } = MOTION;
  const wrapper = root.querySelector<HTMLElement>(".wrapper")!;
  const canvas = root.querySelector<HTMLElement>(".giant-canvas")!;
  const title = root.querySelector<HTMLElement>(".top-title")!;
  const rows = every(root, ".giant-row");
  const arrows = every(root, ".diag-down-arrow, .diag-up-arrow");

  /** Camera path: title, then each row from its first letter to its last prop. */
  function plan() {
    const vw = window.innerWidth, vh = screenLarge();
    const css = getComputedStyle(root);
    const inset = vw * (parseFloat(css.getPropertyValue("--giant-inset")) || 0.045);
    const openAt = parseFloat(css.getPropertyValue("--giant-open-at")) || 0.5;
    const stops: Stop[] = [];
    const opens: number[] = [];
    for (const row of rows) {
      const x0 = row.getBoundingClientRect().left;
      const width = row.offsetWidth;
      const reach = Math.max(width, ...every(row, ".giant-prop").map((p) => p.getBoundingClientRect().right - x0));
      const y = vh / 2 - (row.offsetTop + row.offsetHeight / 2);
      opens.push(stops.length);
      if (reach <= vw - 2 * inset) stops.push({ x: vw / 2 - (row.offsetLeft + width / 2), y, closes: true });
      else {
        stops.push({ x: inset - row.offsetLeft, y, closes: false });
        stops.push({ x: vw - (reach > width ? 2 * inset : inset) - (row.offsetLeft + reach), y, closes: true });
      }
    }
    stops.unshift({ x: stops[0].x, y: vh * openAt - (title.offsetTop + title.offsetHeight / 2), closes: true });
    return round(stops, opens.map((i) => i + 1));
  }

  /** Softens sharp turns so the camera does not jolt. */
  function round(stops: Stop[], opens: number[]) {
    const out: Stop[] = [];
    const map: number[] = [];
    stops.forEach((s, i) => {
      map[i] = out.length;
      const a = stops[i - 1], b = stops[i + 1];
      const inLen = a ? Math.hypot(s.x - a.x, s.y - a.y) : 0, outLen = b ? Math.hypot(b.x - s.x, b.y - s.y) : 0;
      if (inLen < 1 || outLen < 1) return void out.push(s);
      const cos = ((s.x - a.x) * (b.x - s.x) + (s.y - a.y) * (b.y - s.y)) / (inLen * outLen);
      if (Math.acos(clamp(cos, -1, 1)) < (70 * Math.PI) / 180) return void out.push(s);
      const cut = 0.13 * Math.min(inLen, outLen);
      const from = { x: s.x - ((s.x - a.x) / inLen) * cut, y: s.y - ((s.y - a.y) / inLen) * cut };
      const to = { x: s.x + ((b.x - s.x) / outLen) * cut, y: s.y + ((b.y - s.y) / outLen) * cut };
      for (let k = 0; k <= 4; k++) {
        const t = k / 4, u = 1 - t;
        out.push({
          x: u * u * from.x + 2 * u * t * s.x + t * t * to.x,
          y: u * u * from.y + 2 * u * t * s.y + t * t * to.y,
          closes: k === 4 && s.closes,
        });
      }
    });
    return { stops: out, opens: opens.map((i) => map[i]) };
  }
  const lengths = (s: Point[]) => s.slice(1).map((p, i) => Math.hypot(p.x - s[i].x, p.y - s[i].y));
  const sum = (n: number[]) => n.reduce((a, b) => a + b, 0);

  /* ---- layers drift at their own rate as they cross the screen ---- */
  const layers = every(root, ".giant-prop, .giant-slot").map((el) => {
    const css = getComputedStyle(el);
    return {
      el, home: 0, turns: el.classList.contains("giant-prop--tag"),
      drift: parseFloat(css.getPropertyValue("--pp")) || 0.03,
      ease: gsap.parseEase(css.getPropertyValue("--pe").trim()) ?? gsap.parseEase("power2.inOut"),
    };
  });
  const measureLayers = () => layers.forEach((l) => {
    l.home = l.el.offsetWidth / 2;
    for (let n: Element | null = l.el; n instanceof HTMLElement && n !== canvas; n = n.offsetParent) l.home += n.offsetLeft;
  });
  const drift = () => {
    const vw = window.innerWidth, x = Number(gsap.getProperty(canvas, "x"));
    for (const l of layers) {
      const t = clamp((x + l.home - vw / 2) / (0.65 * vw), -1, 1);
      const p = Math.sign(t) * l.ease(Math.abs(t));
      l.el.style.setProperty("--pdx", `${(-l.drift * vw * p).toFixed(2)}px`);
      if (l.turns) l.el.style.setProperty("--prot", `${(-8 * p).toFixed(2)}deg`);
    }
  };

  /* ---- entrances ---- */
  const letters = rows.map((r) => every(r, ".char"));
  const tapes = rows.map((r) => every(r, ".giant-tape"));
  gsap.set(letters.flat(), { yPercent: reveal.hidden });
  gsap.set(every(root, ".giant-index"), { autoAlpha: 0 });
  tapes.flat().forEach((t) => t.style.setProperty("--peel", "0"));
  const paths = arrows.map((a) => Array.from(a.querySelectorAll("path")));
  paths.flat().forEach((p) => {
    const n = p.getTotalLength();
    gsap.set(p, { strokeDasharray: `${n} ${n + 2}`, strokeDashoffset: n + 1 });
  });

  const seen = new Set<Element>();
  const fresh = <T extends Element>(els: T[]) => els.filter((e) => !seen.has(e) && seen.add(e));
  const riseLetters = (els: HTMLElement[]) => {
    const next = fresh(els);
    if (!next.length) return;
    for (const c of next) {
      const giant = c.closest(".giant");
      if (giant?.querySelector(".char") === c) gsap.to(giant.querySelector(".giant-index"), { autoAlpha: 1, duration: reveal.duration, ease: "power1.out" });
    }
    gsap.to(shuffle(next), { yPercent: 0, duration: reveal.duration, stagger: story.stagger, ease: reveal.ease });
  };
  const stick = (els: HTMLElement[]) => fresh(els).forEach((t) =>
    gsap.to(t, { "--peel": 1, duration: story.tape, delay: story.tapeDelay, ease: "power2.inOut" }));
  const draw = (i: number) => {
    if (!fresh([arrows[i]]).length) return;
    const [line, head] = paths[i];
    gsap.timeline()
      .to(line, { strokeDashoffset: 0, duration: story.arrow, ease: "power2.inOut" })
      .to(head, { strokeDashoffset: 0, duration: story.arrowHead, ease: "power2.inOut" });
  };

  // Letters that arrive together are batched so they still rise in random order.
  let batch: HTMLElement[] = [];
  let pending: gsap.core.Tween | null = null;
  const flush = () => {
    pending?.kill();
    pending = null;
    riseLetters(batch);
    batch = [];
  };
  const io = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      io.unobserve(target);
      const arrow = arrows.indexOf(target as HTMLElement);
      const tape = target.querySelector<HTMLElement>(":scope > .giant-tape");
      if (arrow >= 0) draw(arrow);
      else if (tape) stick([tape]);
      else {
        batch.push(target.firstElementChild as HTMLElement);
        if (batch.length >= story.batchMax) flush();
        else pending ??= gsap.delayedCall(story.batchWindow, flush);
      }
    }
  }, { rootMargin: "20%" });
  [...letters.flat(), ...tapes.flat()].forEach((el) => io.observe(el.parentElement!));
  arrows.forEach((a) => io.observe(a));

  const titleChars = every(title, ".char");
  gsap.set(titleChars, { yPercent: reveal.hidden });
  const chip = chipFlip(title.querySelector<HTMLElement>(".subhead")!, 0.32);
  ScrollTrigger.create({
    trigger: title, start: "top 75%", once: true,
    onEnter: () => {
      gsap.to(shuffle(titleChars), { yPercent: 0, duration: reveal.duration, stagger: story.titleStagger, ease: reveal.ease });
      chip.play();
    },
  });

  /* ---- camera ---- */
  let path = plan();
  const at = (i: number, axis: "x" | "y") => () => path.stops[Math.min(i, path.stops.length - 1)][axis];
  gsap.set(canvas, { x: at(0, "x"), y: at(0, "y") });
  measureLayers();
  drift();
  const tl = gsap.timeline({ onUpdate: drift });
  const legs = lengths(path.stops), total = sum(legs) || 1;
  const times = [0];
  legs.forEach((len, i) => {
    tl.to(canvas, { x: at(i + 1, "x"), y: at(i + 1, "y"), duration: len / total, ease: "none" });
    times.push(tl.duration());
  });
  // A fast scroll can outrun the observer, so each row is also completed by position.
  path.opens.forEach((open, i) => {
    const end = times[(path.opens[i + 1] ?? path.stops.length) - 1];
    tl.call(() => {
      flush();
      riseLetters(letters[i]);
      stick(tapes[i]);
    }, undefined, Math.max(0, end - 0.001));
    if (i) tl.call(() => draw(i - 1), undefined, Math.max(0, times[open] - 0.001));
  });
  ScrollTrigger.create({
    trigger: wrapper, start: "top top", end: () => `+=${Math.round(sum(lengths(path.stops)))}`,
    pin: true, scrub: MOTION.scroll.scrub, invalidateOnRefresh: true, animation: tl,
    onRefreshInit: () => { path = plan(); },
    onRefresh: () => { measureLayers(); drift(); },
  });

  return () => {
    io.disconnect();
    pending?.kill();
  };
}
