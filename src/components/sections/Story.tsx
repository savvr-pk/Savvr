"use client";

import { Fragment, useEffect, useRef } from "react";
import { Letters } from "@/components/ui/Letters";
import { Peel } from "@/components/ui/Peel";
import { STORY } from "@/content/home";
import { LIME_TAPE } from "@/content/site";
import { initHeadline, initPoke } from "@/lib/effects";
import { gsap } from "@/lib/motion";
import type { Beat, Direction, Vars } from "@/types/content";
import { initStory } from "./story-motion";

const Shot = ({ src, alt = "", className }: { src: string; alt?: string; className: string }) => (
  <span className={`tale-shot ${className}`}>
    <img src={src} alt={alt} width={900} height={900} />
    <Peel className="tale-tape" mode="manual" from={0.4} dir="88.4deg" src={LIME_TAPE} back="lime" width=".46em" height=".119em" />
  </span>
);

function BeatView({ beat, i }: { beat: Beat; i: number }) {
  return (
    <li className="tale-stop tale-beat" data-mirror={i % 2 === 1} style={{ "--i": i + 1 } as Vars}>
      <h3 className="tale-words" aria-label={beat.lines.map((l) => l.words.join(" ")).join(" ")}>
        {beat.lines.map(({ words, photoAt }, k) => (
          <span key={k} className="tale-line" aria-hidden="true">
            {words.map((word, w) => (
              <Fragment key={w}>
                {photoAt === w && <Shot className="tale-shot--inline" src={beat.inline} />}
                <span className="tale-word"><Letters text={word} /></span>
              </Fragment>
            ))}
            {photoAt === words.length && <Shot className="tale-shot--inline" src={beat.inline} />}
          </span>
        ))}
      </h3>
      <div className="tale-more">
        <p className="tale-text">{beat.text}</p>
        <Shot className="tale-shot--big" src={beat.photo.src} alt={beat.photo.alt} />
      </div>
    </li>
  );
}

/** What Savvr is, told in four parts. One camera glides past them without stopping.
    The markup reads as a plain column, so it also works without the animation. */
export function Story({ direction }: { direction: Direction }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(initStory(root), initHeadline(root, ".tale-title .char", "top 55%", 0.02), initPoke(root, ".tale-title"));
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, [direction]);

  return (
    <section ref={ref} className="tale" id="about" data-direction={direction}>
      <div className="tale-track">
        <div className="tale-stage">
          <div className="tale-canvas">
            <h2 className="tale-stop tale-title" aria-label={STORY.title}>
              <span aria-hidden="true"><Letters text={STORY.title} /></span>
            </h2>
            <ol className="tale-list">
              {STORY.beats.map((beat, i) => <BeatView key={beat.text} beat={beat} i={i} />)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
