"use client";

import { useEffect, useRef } from "react";
import { WaveBand } from "@/components/sections/WaveBand";
import { Letters } from "@/components/ui/Letters";
import { Peel } from "@/components/ui/Peel";
import { PillButton } from "@/components/ui/PillButton";
import { KITCHENS } from "@/content/home";
import { CREAM_TAPE, LIME_TAPE } from "@/content/site";
import { initHeadline, initPeel, initPoke, initRise } from "@/lib/effects";
import { gsap } from "@/lib/motion";

/** That every kitchen is checked, and which places sell on Savvr. */
export function Kitchens() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(
        initHeadline(root, ".kitchens-title .char", "top 55%", 0.02),
        initPeel(root), initRise(root), initPoke(root, ".kitchens-title"),
      );
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, []);

  const { items, photo, places, sell } = KITCHENS;
  return (
    <section ref={ref} className="kitchens arc-bite" id="kitchens">
      <h2 className="kitchens-title" aria-label={KITCHENS.title.join(" ")}>
        {KITCHENS.title.map((line) => (
          <span key={line} className="line" aria-hidden="true"><Letters text={line} /></span>
        ))}
      </h2>
      <div className="kitchens-row">
        <div className="kitchens-shot" data-rise>
          <img src={photo.src} alt={photo.alt} width={1000} height={1000} loading="lazy" />
          <Peel className="kitchens-tape" src={LIME_TAPE} back="lime" width="var(--check-tape)" height="calc(var(--check-tape) * .2589)" />
        </div>
        <div className="check-note" data-rise>
          <Peel className="check-tape" src={CREAM_TAPE} width="var(--check-tape)" height="calc(var(--check-tape) * .2589)" />
          <p>{KITCHENS.text}</p>
          <ul>
            {items.map((item) => (
              <li key={item}>
                <svg viewBox="0 0 20 16" fill="none" aria-hidden="true"><path d="M2 8.5 7.5 14 18 2" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <WaveBand />

      <ul className="places">
        {places.map(({ name, examples, tone, bag }) => (
          <li key={name} className="place" data-tone={tone} data-rise>
            <h3>{name}</h3>
            <img src={bag} alt="" width={900} height={900} loading="lazy" />
            <p>{examples}</p>
          </li>
        ))}
      </ul>
      <p className="places-small">{KITCHENS.small}</p>
      <div className="kitchens-sell">
        <h3>{sell.title}</h3>
        <p>{sell.text}</p>
        <PillButton href="/business" look="outline">{sell.cta}</PillButton>
      </div>
    </section>
  );
}
