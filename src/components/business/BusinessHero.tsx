"use client";

import { useEffect, useRef } from "react";
import { HandNote } from "@/components/ui/HandNote";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Letters } from "@/components/ui/Letters";
import { Peel } from "@/components/ui/Peel";
import { PillButton } from "@/components/ui/PillButton";
import { PITCH } from "@/content/business";
import { HELLO_LINK, LIME_TAPE } from "@/content/site";
import { initHandNotes, initHeadline, initPoke } from "@/lib/effects";
import { gsap, reducedMotion } from "@/lib/motion";

export function BusinessHero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(initHeadline(root, ".pitch-title .char", "top bottom", 0.025), initHandNotes(root), initPoke(root, ".pitch-title"));
      if (reducedMotion()) return;
      gsap.from(root.querySelectorAll(".pitch-text > *"), { autoAlpha: 0, y: 34, duration: 0.7, stagger: 0.09, ease: "back.out(1.6)", delay: 0.35 });
      gsap.from(root.querySelector(".pitch-shot"), { y: "18vw", rotation: 9, duration: 1.1, ease: "back.out(1.3)" });
      gsap.fromTo(root.querySelector(".pitch-tape"), { "--peel": 0 }, { "--peel": 1, duration: 0.7, delay: 0.75, ease: "power2.inOut" });
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="pitch">
      <div className="arc-foot" data-paper="true" aria-hidden="true" />
      <div className="pitch-row">
        <div className="pitch-text">
          <p className="pitch-corner">{PITCH.corner.join(" ")}</p>
          <h1 className="pitch-title" aria-label={PITCH.title.join(" ")}>
            {PITCH.title.map((line) => (
              <span key={line} className="line" aria-hidden="true"><Letters text={line} /></span>
            ))}
          </h1>
          <p className="pitch-lede">{PITCH.lede}</p>
          <div className="pitch-actions" data-cta>
            <PillButton href="#contact">{PITCH.cta}</PillButton>
            <PillButton href={HELLO_LINK} look="outline" icon={WhatsAppIcon}>{PITCH.chat}</PillButton>
          </div>
        </div>
        <figure className="pitch-shot">
          <Peel className="pitch-tape" mode="manual" src={LIME_TAPE} back="lime" width="var(--pitch-tape)" height="calc(var(--pitch-tape) * .2589)" />
          <img src={PITCH.image} alt={PITCH.alt} />
        </figure>
      </div>
      <HandNote className="pitch-note" lines={PITCH.note} />
    </section>
  );
}
