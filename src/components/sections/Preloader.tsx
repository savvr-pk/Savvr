"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { LOGO } from "@/content/site";
import { gsap, isHeld, reducedMotion, release, startSweep } from "@/lib/motion";
import type { BagId } from "@/types/content";

const LAYERS: BagId[] = ["sweet", "crusty", "flaky", "savoury", "cosy", "gooey"];
const COLS = 64;
const BEND = 1.85;

/** The logo as a flexible sticker: thin vertical slices laid along a bending curve. */
function createSticker(host: HTMLElement) {
  const back = "#60a000";
  const pose = { scale: 0.62, tilt: -78, y: 0, alpha: 0, bend: BEND, fold: 1, wave: 0.35, phase: 0, sheen: 0 };
  const sticker = document.createElement("div");
  sticker.className = "preloader-sticker";
  const w = host.clientWidth, h = (281.4 * w) / 600, step = w / COLS;
  host.style.perspective = `${6.6 * w}px`;
  sticker.style.transformOrigin = "50% 25%";
  const cols = Array.from({ length: COLS }, (_, i) => {
    const col = document.createElement("div");
    col.className = "preloader-col";
    Object.assign(col.style, { left: `${i * step}px`, width: `${step + 1.3}px`, height: `${h}px` });
    const layer = (name: string) => {
      const d = document.createElement("div");
      d.className = `preloader-${name}`;
      col.append(d);
      return d;
    };
    const at = `${-i * step}px 0`, size = `${w}px ${h}px`;
    const ink = layer("ink"), sheen = layer("sheen"), under = layer("back");
    Object.assign(ink.style, { backgroundImage: `url(${LOGO})`, backgroundSize: size, backgroundPosition: at });
    Object.assign(sheen.style, { backgroundImage: "linear-gradient(118deg, transparent 20%, rgb(255 255 255 / .16) 50%, transparent 80%)", backgroundSize: size });
    under.style.background = back;
    for (const d of [sheen, under]) Object.assign(d.style, { maskImage: `url(${LOGO})`, maskSize: size, maskPosition: at });
    sticker.append(col);
    return { col, ink, sheen, under };
  });
  host.append(sticker);
  const draw = () => {
    sticker.style.opacity = String(pose.alpha);
    sticker.style.transform = `translate3d(0, ${pose.y}px, 0) rotateX(${pose.tilt}deg) scale(${pose.scale})`;
    let x = 0, z = 0;
    const spots = cols.map((_, i) => {
      const u = (i + 0.5) / COLS;
      const c = gsap.utils.clamp(0, 1, (u - 0.22) / 0.18);
      const a = pose.bend * (u - 0.5) + pose.fold * c * c * (3 - 2 * c) + pose.wave * Math.sin(2 * Math.PI * (1.95 * u - pose.phase));
      const dx = Math.cos(a) * step, dz = Math.sin(a) * step;
      const spot = { a, x: x + dx / 2, z: z + dz / 2 };
      x += dx;
      z += dz;
      return spot;
    });
    const mid = spots[COLS / 2].z;
    cols.forEach(({ col, ink, sheen, under }, i) => {
      const s = spots[i], cos = Math.cos(s.a), front = cos >= 0;
      col.style.transform = `translate3d(${s.x + (w - x) / 2 - (i + 0.5) * step}px, 0, ${s.z - mid}px) rotateY(${(-s.a * 180) / Math.PI}deg)`;
      ink.style.filter = `brightness(${Math.max(0.2, 1 - 0.48 * (1 - cos))})`;
      under.style.filter = `brightness(${Math.max(0.2, -cos)})`;
      ink.style.opacity = sheen.style.opacity = front ? "1" : "0";
      under.style.opacity = front ? "0" : "1";
      sheen.style.backgroundPosition = `${-i * step + (2 * pose.sheen - 1) * w}px 0`;
    });
  };
  return { pose, draw };
}

/** Logo lands, then seven colour sheets lift away in turn. Entrances wait for release(). */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  // Arriving from another page, there is nothing to wait for.
  useLayoutEffect(() => {
    if (!isHeld() || reducedMotion()) ref.current!.style.visibility = "hidden";
  }, []);

  useEffect(() => {
    const root = ref.current!;
    if (!isHeld() || reducedMotion()) return release();
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const mark = root.querySelector<HTMLElement>(".preloader-mark")!;
    const sheets = [root.querySelector(".preloader-sheet"), ...root.querySelectorAll(".preloader-layer")];
    const { pose, draw } = createSticker(mark);
    gsap.ticker.add(draw);
    gsap.ticker.lagSmoothing(250, 120);

    const inAt = 0.4, land = 0.92, unroll = inAt + land * 0.26;
    const tl = gsap.timeline();
    tl.set(mark, { autoAlpha: 1 }, inAt)
      .fromTo(pose, { y: 0.064 * mark.clientWidth }, { y: 0, duration: land, ease: "power3.out" }, inAt)
      .to(pose, { alpha: 1, duration: land * 0.28, ease: "none" }, inAt)
      .to(pose, { scale: 1, duration: land, ease: "back.out(2.8)" }, inAt)
      .to(pose, { tilt: 0, duration: land, ease: "back.out(2.24)" }, inAt)
      .to(pose, { fold: 0, duration: 0.74, ease: "sine.inOut" }, unroll)
      .to(pose, { bend: -BEND * 0.72, duration: 0.74, ease: "sine.inOut" }, unroll)
      .to(pose, { bend: 0, duration: 0.4, ease: "sine.inOut" }, unroll + 0.74)
      .to(pose, { wave: 0, duration: 2, ease: "elastic.out(1, 0.42)" }, unroll)
      .to(pose, { phase: 0.6, duration: 2, ease: "none" }, inAt)
      .to(pose, { sheen: 1, duration: 1.06, ease: "power1.inOut" }, inAt);

    // Uneven gaps keep the lift from looking mechanical.
    let at = 2.9, end = 0;
    sheets.forEach((sheet, i) => {
      if (i) at += 0.09 * (1 + 0.4 * (2 * ((0.6180339887 * i) % 1) - 1));
      end = 1.05 * (1 + 0.018 * i);
      tl.to(sheet, { yPercent: -100, duration: end, ease: "power3.inOut" }, at);
    });
    tl.call(startSweep, undefined, at + 0.33 * end)
      .call(release, undefined, at + 0.55 * end)
      .set(root, { visibility: "hidden" })
      .call(() => void (history.scrollRestoration = "auto"))
      .call(() => gsap.ticker.remove(draw));
    return () => {
      gsap.ticker.remove(draw);
      tl.revert();
      mark.replaceChildren();
    };
  }, []);

  return (
    <div ref={ref} className="site-preloader" aria-hidden="true">
      {LAYERS.map((id, i) => (
        <div key={id} className="preloader-layer arc-cut" data-bag={id} style={{ background: "var(--bg)", zIndex: LAYERS.length - i }} />
      ))}
      <div className="preloader-sheet arc-cut" style={{ zIndex: LAYERS.length + 1 }}>
        <div className="preloader-mark" />
      </div>
    </div>
  );
}
