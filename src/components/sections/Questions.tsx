"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Letters } from "@/components/ui/Letters";
import { QuestionList } from "@/components/ui/QuestionList";
import { initHeadline, initPoke } from "@/lib/effects";
import { gsap } from "@/lib/motion";
import type { Question } from "@/types/content";

interface QuestionsProps {
  /** Links point here, so it must be different on every page. */
  id: string;
  title: string[];
  items: Question[];
  /** Anything that belongs on the same sheet, above the questions. */
  above?: ReactNode;
}

/** Questions on a sheet of paper. */
export function Questions({ id, title, items, above }: QuestionsProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(initHeadline(root, ".questions-title .char", "top 70%", 0.02), initPoke(root, ".questions-title"));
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
        <h2 className="questions-title" aria-label={title.join(" ")}>
          {title.map((line) => (
            <span key={line} className="line" aria-hidden="true"><Letters text={line} /></span>
          ))}
        </h2>
        <QuestionList items={items} name={id} />
      </div>
    </section>
  );
}
