"use client";

import { useEffect, useRef } from "react";
import { Letters } from "@/components/ui/Letters";
import { Peel } from "@/components/ui/Peel";
import { Tag } from "@/components/ui/Tag";
import { STEPS } from "@/content/home";
import { LIME_TAPE } from "@/content/site";
import type { Direction, Vars } from "@/types/content";
import { initHow } from "./how-motion";

interface HowProps {
  /** Which way the page travels between steps. */
  direction: Direction;
}

/** Three steps, one screen each, then a zoom out to all three side by side.
    The markup is laid out as that final overview, so it also works without the animation. */
export function HowItWorks({ direction }: HowProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => initHow(ref.current!, direction), [direction]);

  return (
    <section ref={ref} className="how" id="story">
      <span className="how-brow" aria-hidden="true" />
      <div className="how-track">
        <div className="how-stage">
          <header className="how-head">
            <Tag>{STEPS.tag}</Tag>
            <h2>{STEPS.title.map((line) => <span key={line}>{line} </span>)}</h2>
          </header>
          <ol className="how-list">
            {STEPS.items.map(({ tone, title, text, photo, food }, i) => (
              <li key={title} className="how-step" data-tone={tone}>
                <span className="how-card" aria-hidden="true" />
                {food.map((f) => (
                  <img key={f.src} className="how-food" src={f.src} alt="" loading="lazy" style={{ "--x": `${f.x}%`, "--y": `${f.y}%`, "--d": f.d, "--turn": `${f.turn}deg` } as Vars} />
                ))}
                <p className="how-number">Step {i + 1}</p>
                <h3 className="how-title" aria-label={title}>
                  <span aria-hidden="true"><Letters text={title} /></span>
                </h3>
                <p className="how-text">{text}</p>
                <div className="how-photo">
                  <img src={photo.src} alt={photo.alt} width={900} height={900} />
                  <Peel className="how-tape" mode="manual" from={0.4} dir="88.4deg" src={LIME_TAPE} back="lime" width=".5em" height=".1294em" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
