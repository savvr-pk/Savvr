"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Letters } from "@/components/ui/Letters";
import { Peel } from "@/components/ui/Peel";
import { PillButton } from "@/components/ui/PillButton";
import { QuestionList } from "@/components/ui/QuestionList";
import { LIME_TAPE } from "@/content/site";
import { initHeadline, initPeel, initPoke } from "@/lib/effects";
import { gsap } from "@/lib/motion";
import type { Question } from "@/types/content";

interface QuestionsProps {
  /** Links point here, so it must be different on every page. */
  id: string;
  title: string[];
  items: Question[];
  /** Cardboard sign beside the questions. */
  sign?: { title: string; text: string; cta: string; href: string };
  /** Anything that belongs on the same sheet, above the questions. */
  above?: ReactNode;
}

/** Questions on a sheet of paper, with an optional cardboard sign taped beside them. */
export function Questions({ id, title, items, sign, above }: QuestionsProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(initHeadline(root, ".questions-title .char", "top 70%", 0.02), initPeel(root), initPoke(root, ".questions-title"));
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="questions arc-bite" id={id}>
      {above}
      <div className="questions-row">
        <div className="questions-side">
          <h2 className="questions-title" aria-label={title.join(" ")}>
            {title.map((line) => (
              <span key={line} className="line" aria-hidden="true"><Letters text={line} /></span>
            ))}
          </h2>
          {sign && (
            <div className="shop-sign">
              <Peel className="shop-sign-tape" src={LIME_TAPE} back="lime" width="var(--sign-tape)" height="calc(var(--sign-tape) * .2589)" />
              <p className="shop-sign-title">{sign.title}</p>
              <p className="shop-sign-text">{sign.text}</p>
              <PillButton href={sign.href}>{sign.cta}</PillButton>
            </div>
          )}
        </div>
        <QuestionList items={items} name={id} />
      </div>
    </section>
  );
}
