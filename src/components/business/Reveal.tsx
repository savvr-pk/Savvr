"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initPeel, initRise } from "@/lib/effects";
import { gsap } from "@/lib/motion";
import type { Tone } from "@/types/content";

/** A section whose [data-rise] children come up as they enter, and whose tape presses down. */
export function Reveal({ children, ...rest }: { children: ReactNode; className: string; id?: string; "data-tone"?: Tone }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(initPeel(root), initRise(root));
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, []);

  return <section ref={ref} {...rest}>{children}</section>;
}
