"use client";

import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ArchedLine, Letters } from "@/components/ui/Letters";
import { PillButton } from "@/components/ui/PillButton";
import { FIND_BAGS, HERO } from "@/content/home";
import { JOIN_LINK, LOGO } from "@/content/site";
import { initPoke } from "@/lib/effects";
import { gsap } from "@/lib/motion";
import { initHeroBag, initHeroCopy, initHeroLogo } from "./hero-motion";

/** One message and one button. Everything else about Savvr is in the section below. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(
        initHeroCopy(root), initHeroBag(root), initHeroLogo(root),
        initPoke(root, ".hero-title-wide"), initPoke(root, ".hero-title-tall"),
      );
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="hero-section" id="top">
      <div className="hero-sheet arc-foot" data-paper="true" aria-hidden="true" />
      <div className="hero-copy">
        <p className="hero-kicker">
          <span className="sr-only">Launching Savvr in Lahore</span>
          <span className="half" aria-hidden="true"><Letters text={HERO.kicker[0]} /></span>
          <span className="hero-mark-slot" aria-hidden="true">
            <img className="hero-mark" src={LOGO} alt="" draggable={false} />
          </span>
          <span className="half" aria-hidden="true"><Letters text={HERO.kicker[1]} /></span>
        </p>
        <h1 className="hero-title" aria-label={HERO.title.wide.join(" ")}>
          {(["wide", "tall"] as const).map((shape) => (
            <span key={shape} className={`hero-title-${shape}`}>
              {HERO.title[shape].map((line) => <ArchedLine key={line} text={line} />)}
            </span>
          ))}
        </h1>
        <div className="hero-pitch">
          <p className="hero-tagline">{HERO.tagline}</p>
          <p className="hero-lede">{HERO.lede}</p>
          <div data-cta>
            <PillButton href={JOIN_LINK} icon={WhatsAppIcon}>{FIND_BAGS}</PillButton>
          </div>
        </div>
      </div>
      <div className="hero-bag"><img src={HERO.image} alt={HERO.alt} width={1200} height={1325} fetchPriority="high" /></div>
    </section>
  );
}
