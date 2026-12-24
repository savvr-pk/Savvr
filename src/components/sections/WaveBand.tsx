"use client";

import { useEffect, useRef } from "react";
import { BAND } from "@/content/home";
import { clamp, gsap, reducedMotion, whileVisible } from "@/lib/motion";

/* A picture of food sits in the gap after each phrase. */
const GAP = " ".repeat(7);
const PHRASE = `${BAND.text}${GAP}`;
const REPEATS = 6;
/* A sine-like ribbon, drawn well past both edges so the text can travel along it. */
const PATH = `M -3200,330 ${Array.from({ length: 14 }, (_, i) => {
  const x = -3200 + 800 * i;
  return `Q ${x + 400},${i % 2 ? 200 : 460} ${x + 800},330`;
}).join(" ")}`;

/** One sentence riding a ribbon of tape. Its speed follows the scroll. */
export function WaveBand() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const path = root.querySelector<SVGPathElement>("defs path")!;
    const text = root.querySelector<SVGTextElement>("text")!;
    const run = root.querySelector<SVGTextPathElement>("textPath")!;
    const foods = Array.from(root.querySelectorAll<SVGImageElement>(".band-food"));
    let tween: gsap.core.Tween | null = null;
    let tick: (() => void) | null = null;
    let off: (() => void) | null = null;
    let dead = false;

    void document.fonts.ready.then(() => {
      if (dead) return;
      const length = path.getTotalLength();
      const phrase = text.getSubStringLength(0, PHRASE.length);
      const slot = text.getSubStringLength(0, BAND.text.length) + text.getSubStringLength(BAND.text.length, GAP.length) / 2;
      let lo = 0, hi = length;
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).x < 0) lo = mid;
        else hi = mid;
      }
      const start = lo + 40;
      const place = (offset: number) => {
        run.setAttribute("startOffset", String(offset));
        foods.forEach((b, i) => {
          const at = offset + i * phrase + slot;
          if (at < 0 || at > length) return void (b.style.visibility = "hidden");
          const p = path.getPointAtLength(at), a = path.getPointAtLength(at - 8), c = path.getPointAtLength(at + 8);
          b.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${(Math.atan2(c.y - a.y, c.x - a.x) * 180) / Math.PI})`);
          b.style.visibility = "visible";
        });
      };
      place(start);
      if (reducedMotion()) return;

      const s = { at: start };
      // One loop is one of each picture, so none of them changes when it starts over.
      const loop = phrase * BAND.food.length;
      tween = gsap.to(s, { at: start - loop, duration: loop / 120, ease: "none", repeat: -1, paused: true, onUpdate: () => place(s.at) });
      let lastY = window.scrollY, speed = 0.9, visible = false;
      tick = () => {
        const dy = window.scrollY - lastY;
        lastY = window.scrollY;
        if (!visible) return;
        const target = clamp(0.9 + 0.5 * dy, -4, 5);
        speed += (target - speed) * (Math.abs(target - 0.9) > Math.abs(speed - 0.9) ? 0.12 : 0.03);
        tween!.timeScale(speed);
      };
      gsap.ticker.add(tick);
      off = whileVisible(root, (on) => {
        visible = on;
        tween!.paused(!on);
      }, "600px 0px");
    });
    return () => {
      dead = true;
      if (tick) gsap.ticker.remove(tick);
      tween?.kill();
      off?.();
    };
  }, []);

  return (
    <div ref={ref} className="wave-band" aria-hidden="true">
      <svg viewBox="-80 60 1760 540" preserveAspectRatio="xMidYMid slice">
        <defs>
          <path id="wave-band-path" d={PATH} fill="none" />
          <pattern id="wave-band-grain" patternUnits="userSpaceOnUse" x="0" y="60" width="1600" height="900">
            <image href="/savvr/props/paper.webp" width="1600" height="900" />
          </pattern>
        </defs>
        <use href="#wave-band-path" className="band-tape" />
        <text className="band-text" dy="0.35em">
          <textPath href="#wave-band-path" startOffset="3295">
            {PHRASE.replaceAll(" ", "\u00a0").repeat(REPEATS)}
          </textPath>
        </text>
        {Array.from({ length: REPEATS }, (_, i) => (
          <image key={i} className="band-food" href={BAND.food[i % BAND.food.length]} x="-95" y="-95" width="190" height="190" />
        ))}
        <use href="#wave-band-path" className="band-tape-grain" />
      </svg>
    </div>
  );
}
