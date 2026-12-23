"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initPeel } from "@/lib/effects";
import { ScrollTrigger, gsap, reducedMotion } from "@/lib/motion";

/** A section whose [data-rise] children come up as they enter, and whose tape presses down. */
export function Reveal({ children, ...rest }: { children: ReactNode; className: string; id?: string; "data-bag"?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    let off = () => {};
    const ctx = gsap.context(() => {
      off = initPeel(root);
      const items = root.querySelectorAll("[data-rise]");
      if (!items.length || reducedMotion()) return;
      gsap.set(items, { autoAlpha: 0, y: 48 });
      ScrollTrigger.batch(items, {
        start: "top 88%", once: true,
        onEnter: (els) => void gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.09, ease: "back.out(1.5)" }),
      });
    }, root);
    return () => {
      off();
      ctx.revert();
    };
  }, []);

  return <section ref={ref} {...rest}>{children}</section>;
}
