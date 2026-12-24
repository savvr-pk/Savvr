"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { MOTION, ScrollTrigger, gsap, reducedMotion, whenRevealed } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/* x and y are the tip of each cursor. */
const CURSORS = {
  arrow: { url: "/savvr/cursors/arrow.svg", w: 48, h: 52, x: 8, y: 9 },
  pointer: { url: "/savvr/cursors/hand.svg", w: 46.4, h: 52, x: 17, y: 6 },
} as const;
const HOT = 'a[href], button, [role="button"], label, summary, select, [data-cursor]';
/* Typing needs the real text cursor. */
const TYPING = 'input:not([type="radio"]), textarea';

/** Smooth scrolling and the custom cursor. */
export function SiteEffects() {
  const ref = useRef<HTMLDivElement>(null);
  const scroller = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    if (reducedMotion()) return;
    const lenis = new Lenis({ duration: MOTION.scroll.duration, anchors: true, stopInertiaOnNavigate: true });
    scroller.current = lenis;
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    lenis.on("scroll", ScrollTrigger.update);
    let later: gsap.core.Tween | null = null;
    const off = whenRevealed(() => {
      later = gsap.delayedCall(2, () => gsap.ticker.lagSmoothing(0));
    });
    return () => {
      off();
      later?.kill();
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      scroller.current = null;
    };
  }, []);

  // A refresh starts at the top (see BOOT_SCRIPT). Going back to an earlier page still returns to where
  // you were, and that has to be switched on before leaving it.
  useEffect(() => {
    const leave = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href^="/"]')) ScrollTrigger.clearScrollMemory("auto");
    };
    document.addEventListener("click", leave, true);
    return () => document.removeEventListener("click", leave, true);
  }, []);

  // Each page has its own height, and the story pins itself, so measure before going to a #section.
  useEffect(() => {
    let frame = 0;
    const off = whenRevealed(() => {
      frame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        const target = location.hash && document.getElementById(location.hash.slice(1));
        if (!target) return;
        if (scroller.current) scroller.current.scrollTo(target, { immediate: true, force: true });
        else target.scrollIntoView();
      });
    });
    return () => {
      off();
      cancelAnimationFrame(frame);
    };
  }, [path]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current!;
    const html = document.documentElement;
    const quick = reducedMotion() ? 0 : 0.28;
    const ac = new AbortController();
    const opts = { signal: ac.signal, passive: true };
    let hot = false, down = false, typing = false;
    gsap.set(el, { autoAlpha: 0, rotation: 7 });
    html.classList.add("has-cursor");
    const pose = () => {
      const c = CURSORS[hot ? "pointer" : "arrow"];
      Object.assign(el.style, {
        backgroundImage: `url("${c.url}")`, width: `${c.w}px`, height: `${c.h}px`,
        translate: `${-c.x}px ${-c.y}px`, transformOrigin: `${c.x}px ${c.y}px`,
      });
      gsap.to(el, { scale: down ? 0.86 : hot ? 1.08 : 1, rotation: hot ? -4 : 7, duration: quick, ease: "power3.out", overwrite: "auto" });
    };
    window.addEventListener("pointermove", (e) => gsap.set(el, { x: e.clientX, y: e.clientY, autoAlpha: typing ? 0 : 1 }), opts);
    document.addEventListener("pointerover", (e) => {
      const target = e.target as Element;
      typing = !!target.closest?.(TYPING);
      const next = !!target.closest?.(HOT);
      if (next !== hot) {
        hot = next;
        pose();
      }
    }, opts);
    for (const [type, value] of [["pointerdown", true], ["pointerup", false]] as const)
      window.addEventListener(type, () => { down = value; pose(); }, opts);
    html.addEventListener("pointerleave", () => gsap.set(el, { autoAlpha: 0 }), opts);
    return () => {
      ac.abort();
      html.classList.remove("has-cursor");
      gsap.killTweensOf(el);
    };
  }, []);

  return <div ref={ref} className="cursor-arrow" aria-hidden="true" style={{ visibility: "hidden" }} />;
}
