import type Matter from "matter-js";
import { MOTION, ScrollTrigger, clamp, enter, gsap, noop, onViewport, reducedMotion, shuffle, whileVisible, type Cleanup } from "@/lib/motion";
import { SOUNDS, playOnce } from "@/lib/sound";

const every = (root: Element, s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

export function initFooterReveal(root: HTMLElement): Cleanup {
  root.dataset.reveal = "live";
  if (reducedMotion()) return noop;
  const { hidden, duration, stagger, ease } = MOTION.reveal;
  const rise = { yPercent: 0, duration, ease };
  const tl = gsap.timeline({ paused: true });
  enter(tl, shuffle(every(root, ".footer-link .char")), { yPercent: hidden }, { ...rise, stagger: 0.014 }, 0);
  enter(tl, every(root, ".footer-link-dot"), { scale: 0 }, { scale: 1, duration: 0.5, stagger: 0.05, ease: "back.out(2.2)" }, 0.3);
  enter(tl, shuffle(every(root, ".footer-headline .char")), { yPercent: hidden }, { ...rise, stagger }, 0.24);
  // The hover animation is CSS, so inline transforms must be handed back afterwards.
  tl.eventCallback("onComplete", () => void gsap.set(every(root, ".footer-link .char"), { clearProps: "transform" }));
  ScrollTrigger.create({ trigger: root, start: "top 80%", once: true, onEnter: () => tl.play() });
  return noop;
}

/* All distances in vw, so the pile behaves the same at every width. */
const PHYSICS = {
  gravity: 60, wall: 2, floor: 3.2, stagger: 0.26, throwSpeed: 55, dropSpeed: 6, spin: 5, inwardPull: 90, maxSpeed: 85,
  restitution: 0.32, friction: 0.16, airFriction: 0.004, density: 0.001,
};

interface Ball { el: HTMLElement; body: Matter.Body; home: Matter.Vector; side: number; at: number; released: boolean; inside: boolean }

/** Rolls are thrown in from both sides, collide, settle, and can be pushed or thrown. */
export function initBalls(root: HTMLElement): Cleanup {
  if (reducedMotion()) return noop;
  const stage = root.querySelector<HTMLElement>(".footer-bottom")!;
  const els = every(root, ".footer-ball");
  let off = noop;
  let dead = false;
  void import("matter-js").then((m) => {
    if (!dead) off = simulate(m.default ?? m, stage, els);
  });
  return () => {
    dead = true;
    off();
  };
}

function simulate(M: typeof Matter, stage: HTMLElement, els: HTMLElement[]): Cleanup {
  const { Bodies, Body, Composite, Constraint, Engine, Events, Sleeping, Vector } = M;
  const vw = (n: number) => (n * window.innerWidth) / 100;
  const P = PHYSICS;
  let engine: Matter.Engine, balls: Ball[], width = 0, elapsed = 0, scale = 1;
  let visible = false, lastHit = 0, timer = 0;
  let grab: Matter.Constraint | null = null, held: Matter.Body | null = null, moved = false;
  const pointer = { x: 0, y: 0, dx: 0, dy: 0, near: false }, pressed = { x: 0, y: 0 };

  function build(keep?: { fx: number; fy: number; angle: number }[]) {
    width = stage.clientWidth;
    const height = stage.clientHeight, floor = height - vw(P.floor);
    scale = parseFloat(getComputedStyle(els[0]).getPropertyValue("--ball-scale")) || 1;
    engine = Engine.create({ enableSleeping: true });
    engine.gravity.scale = (P.gravity * scale * vw(1)) / 1e6;
    elapsed = 0;
    let left = 0, right = 0;
    balls = els.map((el, i) => {
      const r = el.offsetWidth / 2;
      const home = Vector.create(el.offsetLeft + r, el.offsetTop + r);
      const side = home.x < width / 2 ? -1 : 1;
      const order = side < 0 ? 2 * left++ : 2 * right++ + 1;
      const y = clamp(vw(9) + (1 - order / els.length) * vw(9), r + vw(0.5), floor - r);
      const k = keep?.[i];
      const body = Bodies.circle(k ? k.fx * width : side < 0 ? -vw(4) - r : width + vw(4) + r, k ? k.fy * height : y, r, {
        restitution: P.restitution, friction: P.friction, frictionAir: P.airFriction, density: P.density,
        // Category 2 is the side walls. Balls pass through them on the way in.
        collisionFilter: { category: 1, mask: k ? -1 : ~2, group: 0 },
      });
      if (k) Body.setAngle(body, k.angle);
      return { el, body, home, side, at: order * P.stagger, released: !!k, inside: !!k };
    });
    const t = vw(20), long = width * 3;
    const wall = (x: number, y: number, w: number, h: number, category: number, friction = 0) =>
      Bodies.rectangle(x, y, w, h, { isStatic: true, friction, restitution: P.restitution, collisionFilter: { category, mask: -1, group: 0 } });
    Composite.add(engine.world, [
      wall(width / 2, -t / 2, long, t, 1), wall(width / 2, floor + t / 2, long, t, 1, P.friction),
      wall(-vw(P.wall) - t / 2, height / 2, t, height * 3, 2), wall(width + vw(P.wall) + t / 2, height / 2, t, height * 3, 2),
      ...balls.filter((b) => b.released).map((b) => b.body),
    ]);
    Events.on(engine, "collisionStart", ({ pairs }) => {
      let hit = 0;
      for (const { bodyA: a, bodyB: b, collision: { normal: n } } of pairs)
        hit = Math.max(hit, (60 * Math.abs((a.velocity.x - b.velocity.x) * n.x + (a.velocity.y - b.velocity.y) * n.y)) / vw(1));
      if (hit < 10 || performance.now() - lastHit < 90) return;
      lastHit = performance.now();
      playOnce(SOUNDS.pop, Math.min((hit - 10) / 60, 1) * 0.5);
    });
    paint();
  }
  const paint = () => balls.forEach(({ el, body, home }) =>
    (el.style.transform = `translate3d(${body.position.x - home.x}px, ${body.position.y - home.y}px, 0) rotate(${body.angle}rad)`));

  /** Sweeping the pointer past a ball shoves it. */
  function shove() {
    const speed = Math.min(Math.hypot(pointer.dx, pointer.dy), 60);
    if (!pointer.near || speed < 0.5) return;
    const reach = vw(5);
    const unit = (Math.PI * vw(9) ** 2 * P.density * vw(1)) / 1e6;
    for (const { body } of balls) {
      if (body === held) continue;
      const r = body.circleRadius ?? 0, dx = body.position.x - pointer.x, dy = body.position.y - pointer.y;
      const d = Math.hypot(dx, dy) || 1e-4;
      if (d - r > reach) continue;
      const k = Math.min(1 - (d - r) / reach, 1), nx = dx / d, ny = dy / d;
      const push = 200 * unit * k * (speed / 60), drag = 70 * unit * k;
      Sleeping.set(body, false);
      Body.applyForce(body, { x: body.position.x - nx * r, y: body.position.y - ny * r },
        { x: nx * push + (pointer.dx / speed) * drag, y: ny * push + (pointer.dy / speed) * drag });
    }
  }

  const tick = (_: number, ms: number) => {
    if (!visible) return;
    const dt = Math.min(ms, 32);
    elapsed += dt / 1000;
    for (const b of balls) {
      if (b.released || elapsed < b.at) continue;
      b.released = true;
      Body.setVelocity(b.body, { x: (-b.side * vw(P.throwSpeed)) / 60, y: vw(P.dropSpeed) / 60 });
      Body.setAngularVelocity(b.body, (-b.side * P.spin) / 60);
      Composite.add(engine.world, b.body);
    }
    shove();
    pointer.dx = pointer.dy = 0;
    const steps = Math.ceil(dt / 16.6);
    for (let i = 0; i < steps; i++) Engine.update(engine, dt / steps);
    const max = (vw(P.maxSpeed) * scale) / 60;
    for (const b of balls) {
      const v = b.body.velocity, s = Math.hypot(v.x, v.y);
      if (s > max) Body.setVelocity(b.body, { x: (v.x * max) / s, y: (v.y * max) / s });
      if (!b.released || b.inside) continue;
      const r = b.body.circleRadius ?? 0, x = b.body.position.x;
      if (x > r - vw(P.wall) && x < width + vw(P.wall) - r) {
        b.inside = true;
        b.body.collisionFilter.mask = -1;
      } else {
        Sleeping.set(b.body, false);
        Body.applyForce(b.body, b.body.position, { x: (-b.side * P.inwardPull * vw(1) * b.body.mass) / 1e6, y: 0 });
      }
    }
    if (held) Body.setAngularVelocity(held, 0.9 * held.angularVelocity);
    paint();
  };

  const track = (e: PointerEvent) => {
    const b = stage.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, m = vw(7);
    Object.assign(pointer, { dx: x - pointer.x, dy: y - pointer.y, x, y, near: x > -m && y > -m && x < b.width + m && y < b.height + m });
  };
  const drop = () => {
    if (grab) Composite.remove(engine.world, grab);
    grab = held = null;
  };
  const ac = new AbortController();
  const passive = { signal: ac.signal, passive: true };
  window.addEventListener("pointermove", (e) => {
    if (!visible && !grab) return;
    track(e);
    if (!grab) return;
    if (Math.hypot(pointer.x - pressed.x, pointer.y - pressed.y) > 6) moved = true;
    grab.pointA = { x: pointer.x, y: pointer.y };
  }, passive);
  window.addEventListener("pointerdown", (e) => {
    if (e.button || !visible) return;
    track(e);
    const b = balls.find(({ body, released }) => released && Math.hypot(body.position.x - pointer.x, body.position.y - pointer.y) <= (body.circleRadius ?? 0));
    if (!b) return;
    held = b.body;
    moved = false;
    Object.assign(pressed, { x: pointer.x, y: pointer.y });
    Sleeping.set(held, false);
    const grip = Vector.mult(Vector.rotate(Vector.sub(pointer, held.position), -held.angle), 0.34);
    grab = Constraint.create({ pointA: { x: pointer.x, y: pointer.y }, bodyB: held, pointB: grip, length: 0, stiffness: 0.06, damping: 0.08 });
    Composite.add(engine.world, grab);
    e.preventDefault();
  }, { signal: ac.signal });
  window.addEventListener("pointerup", drop, passive);
  window.addEventListener("pointercancel", drop, passive);
  // Letting go after a throw must not open the social link underneath.
  stage.addEventListener("click", (e) => {
    if (!moved) return;
    e.preventDefault();
    e.stopPropagation();
    moved = false;
  }, { signal: ac.signal, capture: true });

  build();
  gsap.ticker.add(tick);
  const offs = [
    whileVisible(stage, (on) => (visible = on), "-20% 0px"),
    onViewport(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        const h = stage.clientHeight;
        const keep = balls.every((b) => b.inside) ? balls.map(({ body }) => ({ fx: body.position.x / width, fy: body.position.y / h, angle: body.angle })) : undefined;
        drop();
        Engine.clear(engine);
        build(keep);
      }, 180);
    }),
  ];
  return () => {
    clearTimeout(timer);
    ac.abort();
    offs.forEach((f) => f());
    gsap.ticker.remove(tick);
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    els.forEach((el) => (el.style.transform = ""));
  };
}
