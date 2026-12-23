"use client";

import { useEffect, useRef } from "react";
import { HandNote } from "@/components/ui/HandNote";
import { ArchedLine, Letters } from "@/components/ui/Letters";
import { Peel } from "@/components/ui/Peel";
import { PillButton } from "@/components/ui/PillButton";
import { HERO } from "@/content/home";
import { CREAM_TAPE, LIME_TAPE, LOGO } from "@/content/site";
import { initHandNotes, initParallax, initPeel, initPoke } from "@/lib/effects";
import { gsap } from "@/lib/motion";
import { initHeroCopy, initHeroLogo, initHeroNote, initHeroBag } from "./hero-motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(
        initHeroCopy(root), initHeroBag(root, HERO.title.join(" ")), initHeroLogo(root), initHeroNote(root, HERO.checks),
        initPeel(root), initHandNotes(root), initParallax(root), initPoke(root, ".title .h1"),
      );
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="hero-section" id="top">
      <div className="hero-wrapper">
        <div className="top">
          <div className="arc-foot" data-paper="true" aria-hidden="true" />
          <p className="corner-mark">
            <span className="sr-only">{HERO.corner.join(" ")}</span>
            <span className="corner-perf" aria-hidden="true" />
            {HERO.corner.map((line) => (
              <span key={line} className="line" aria-hidden="true">
                <Letters text={line} />
              </span>
            ))}
          </p>
          <div className="title">
            <p className="h4">
              <span className="sr-only">{HERO.kicker.join(" ")}</span>
              <span className="half" aria-hidden="true">
                <Letters text={HERO.kicker[0]} />
              </span>
              <span className="hero-mark-slot" aria-hidden="true">
                <img className="hero-mark" src={LOGO} alt="" draggable={false} />
              </span>
              <span className="half" aria-hidden="true">
                <Letters text={HERO.kicker[1]} />
              </span>
            </p>
            <div className="warped-text">
              <h1 className="h1" aria-label={HERO.title.join(" ")}>
                {HERO.title.map((line) => (
                  <ArchedLine key={line} text={line} />
                ))}
              </h1>
            </div>
            <div className="hero-pitch">
              <p className="hero-lede">{HERO.lede}</p>
              <div className="hero-actions">
                <PillButton href="#join">{HERO.join}</PillButton>
                <PillButton href="/business" look="outline">{HERO.business}</PillButton>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bag" aria-hidden="true">
          <img src="/savvr/bags/closed.webp" alt="" />
        </div>

        <div className="bottom-part">
          <img id="print" src="/savvr/props/print.webp" alt="" />
          <img id="boxes" src="/savvr/props/boxes.webp" alt="" data-parallax="-0.12" data-parallax-ease="9" />
          <div className="cardboard-wrapper">
            <h2 className="h2" aria-label={HERO.cardboard}>
              <span aria-hidden="true">
                {HERO.cardboard.split(" ").map((word, i) => (
                  <span key={i}>
                    <span className="word">
                      <Letters text={word} />
                    </span>{" "}
                  </span>
                ))}
              </span>
            </h2>
            <img id="cardboard" src="/savvr/props/cardboard.webp" alt="" />
          </div>
          <Peel id="tape-on-note" src={CREAM_TAPE} width="var(--tape-w)" height="var(--tape-h)" />
          <Peel id="tape-on-print" src="/savvr/props/tape-lime-tilted.webp" back="lime" width="var(--tape-w)" height="var(--tape-h)" dir="106.952deg" />
          <HandNote lines={HERO.note} />
          <div className="sticky-note" aria-hidden="true" />
          <div className="sr-only">
            <p>{HERO.checks.title}</p>
            <ul>{HERO.checks.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <img id="clip" src="/savvr/props/clip.webp" alt="" />
          <img id="tape-top" src={LIME_TAPE} alt="" />
        </div>
      </div>
    </section>
  );
}
