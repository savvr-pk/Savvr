"use client";

import { useEffect, useRef } from "react";
import { HandNote } from "@/components/ui/HandNote";
import { Letters } from "@/components/ui/Letters";
import { Peel } from "@/components/ui/Peel";
import { Tag } from "@/components/ui/Tag";
import { STORY, STORY_ROWS } from "@/content/home";
import { initHandNotes, initPoke } from "@/lib/effects";
import { gsap } from "@/lib/motion";
import type { StoryRow, StoryShot } from "@/types/content";
import { initStory } from "./story-motion";

const Strip = ({ tape, peelFrom }: StoryShot) => (
  <Peel className="giant-tape" mode="manual" from={peelFrom} dir="88.4deg" {...tape} />
);

function Row({ row }: { row: StoryRow }) {
  return (
    <div className={`giant-row ${row.placement}`}>
      <h3 className="giant" aria-label={row.words.join(" ")}>
        <img className="giant-index" src={row.index} alt="" draggable={false} />
        <Letters text={row.words[0]} />
        <span className="giant-slot" aria-hidden="true" style={row.card.vars}>
          <img className="giant-card" src={row.card.src} alt="" />
          <Strip {...row.card} />
        </span>
        <span>
          <Letters text={row.words[1]} />
        </span>
      </h3>
      <span className="giant-prop giant-prop--shot" aria-hidden="true" style={row.prop.vars}>
        <img src={row.prop.src} alt="" />
        <Strip {...row.prop} />
      </span>
      {row.badges.map((b, i) => (
        <img key={i} className="giant-prop giant-prop--tag" src={b.src} alt="" style={b.vars} />
      ))}
      <HandNote className="giant-note" lines={row.note.lines} style={row.note.vars} />
    </div>
  );
}

function Arrow({ dir }: { dir: "down" | "up" }) {
  const [line, head] = dir === "down"
    ? ["M4 8 C 46 14 100 42 132 84", "M111 80 L132 84 L123 65"]
    : ["M4 92 C 46 86 100 58 132 16", "M111 20 L132 16 L123 35"];
  return (
    <div className={`diag-${dir}-arrow`} aria-hidden="true">
      <svg viewBox="0 0 150 100" fill="none">
        <path className="arrow-line" d={line} />
        <path className="arrow-head" d={head} />
      </svg>
    </div>
  );
}

/** Pinned section. Vertical scroll flies a camera across an oversized canvas. */
export function GiantStory() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(initStory(root), initHandNotes(root));
      root.querySelectorAll<HTMLElement>(".giant-row").forEach((r) => offs.push(initPoke(r, ".giant")));
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="giant-pinning" id="story">
      <span className="giant-brow" aria-hidden="true" />
      <div className="wrapper">
        <div className="giant-canvas">
          <div className="top-title">
            <Tag>{STORY.tag}</Tag>
            <h2 className="h2" aria-label={STORY.title.join(" ")}>
              {STORY.title.map((line) => (
                <span key={line} className="line" aria-hidden="true">
                  <Letters text={line} />
                </span>
              ))}
            </h2>
          </div>
          <Row row={STORY_ROWS[0]} />
          <Arrow dir="down" />
          <Row row={STORY_ROWS[1]} />
          <Arrow dir="up" />
          <Row row={STORY_ROWS[2]} />
        </div>
      </div>
    </section>
  );
}
