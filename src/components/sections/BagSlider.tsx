"use client";

import { useEffect, useRef } from "react";
import { ExploreButton } from "@/components/ui/ExploreButton";
import { ArrowIcon } from "@/components/ui/icons";
import { Peel } from "@/components/ui/Peel";
import { Tag } from "@/components/ui/Tag";
import { BAGS, SLIDER } from "@/content/home";
import { LIME_TAPE } from "@/content/site";
import { LETTER_SLOTS, rupees, setWordVars } from "@/lib/lettering";
import { gsap } from "@/lib/motion";
import { initSlider } from "./slider-motion";

const FIRST = BAGS[0];
const WORD = setWordVars(FIRST.word);
const THE = setWordVars("THE").letters;

export const bagArt = (id: string) => `/savvr/bags/${id}.webp`;
export const bagShots = (id: string) => [1, 2].map((n) => `/savvr/photos/${id}-${n}.webp`);

/** The six Surprise Bags. The first is server-rendered; slider-motion.ts swaps the rest in. */
export function BagSlider() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    let off = () => {};
    const ctx = gsap.context(() => {
      off = initSlider(root, BAGS, bagArt, bagShots);
    }, root);
    return () => {
      off();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="bag-slider" id="bags">
      <div className="wrapper">
        <div className="bg-overlay" aria-hidden="true">
          <div className="bg-layer bg-layer--base" data-bag={FIRST.id} style={{ background: "var(--bg)" }} />
          <div className="bg-layer bg-layer--next arc-cut" />
        </div>
        <h2 className="sr-only" aria-live="polite">{`The ${FIRST.word.toLowerCase()} bag`}</h2>
        <Tag>{SLIDER.tag}</Tag>
        <div className="sweep-paint arc-cut" aria-hidden="true">
          <div className="sweep-inner">
            <Tag className="subhead--next">{SLIDER.tag}</Tag>
          </div>
        </div>

        <div className="orbit">
          <span className="orbit-hint" aria-hidden="true">{SLIDER.hint}</span>
          <div className="orbit-track" role="group" aria-label="Choose a bag">
            {BAGS.map((b) => (
              <button key={b.id} type="button" data-bag={b.id} aria-label={b.label}>
                <span className="orbit-ring" aria-hidden="true" />
                <img src={`/savvr/badges/${b.id}.svg`} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="bag-stage">
          <div className="wrapper bag-stage-inner">
            <div className="left">
              <div className="tags">
                <div className="tag">
                  {FIRST.tags.map((t) => (
                    <p key={t} className="h6">{t}</p>
                  ))}
                </div>
                <div className="subtext">
                  <p className="h5 body-copy">{FIRST.copy}</p>
                </div>
              </div>
            </div>
            <div className="middle">
              {bagShots(FIRST.id).map((src, i) => (
                <span key={src} className="showcase">
                  <img src={src} alt="" />
                  <Peel className="showcase-tape" mode="manual" from={i ? 0.54 : 0.66} src={LIME_TAPE} back="lime" width="136px" height="35.2px" />
                </span>
              ))}
              <div className="top-title" aria-hidden="true">
                {THE.map((vars, i) => <i key={i} style={vars} />)}
              </div>
              <ExploreButton href="#join" label={SLIDER.cta} />
              <div className="key-visual">
                <img src={bagArt(FIRST.id)} alt="" />
              </div>
              <p className="price-sticker">
                <strong>{rupees(FIRST.price)}</strong>
                <span>{`worth ${rupees(FIRST.worth)}`}</span>
              </p>
              <div className="bottom-title" style={WORD.word} aria-hidden="true">
                {Array.from({ length: LETTER_SLOTS }, (_, i) => (
                  <span key={i} className="glyph" style={WORD.letters[i]} hidden={!WORD.letters[i]}><i /></span>
                ))}
              </div>
            </div>
            <p className="stage-small">{SLIDER.small}</p>
          </div>
        </div>

        <div className="bag-nav">
          <button type="button" data-step="-1" aria-label="Previous bag"><ArrowIcon /></button>
          <button type="button" data-step="1" aria-label="Next bag"><ArrowIcon /></button>
        </div>
      </div>
    </section>
  );
}
