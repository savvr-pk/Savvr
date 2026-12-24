"use client";

import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Letters, RisingCopy } from "@/components/ui/Letters";
import { Peel } from "@/components/ui/Peel";
import { PillButton } from "@/components/ui/PillButton";
import { JOIN } from "@/content/home";
import { GROUP_LINK, LIME_TAPE } from "@/content/site";
import { initBodyReveal, initHeadline, initPeel, initPoke } from "@/lib/effects";
import { clamp, docTop, gsap, reducedMotion } from "@/lib/motion";

/** Photo pans inside its frame, by at most the 5% it overhangs. */
function initPan(root: HTMLElement) {
  const frame = root.querySelector<HTMLElement>(".join-shot")!;
  const img = root.querySelector<HTMLElement>(".join-shot-img")!;
  if (reducedMotion()) return () => {};
  const tick = () => {
    const vh = window.innerHeight, h = frame.offsetHeight;
    const p = (window.scrollY + vh / 2 - docTop(frame) - h / 2) / ((vh + h) / 2);
    if (Math.abs(p) < 1.2) img.style.setProperty("--join-pan", `${(clamp(p, -1, 1) * (img.offsetHeight - h)) / 2}px`);
  };
  gsap.ticker.add(tick);
  return () => gsap.ticker.remove(tick);
}

/** The way in: the WhatsApp group where each day's bags are posted. */
export function JoinUs() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(
        initHeadline(root, ".join-headline .char", "top 75%", 0.02),
        initBodyReveal(root), initPeel(root), initPan(root), initPoke(root, ".join-headline"),
      );
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="join arc-bite" id="join">
      <div className="join-row">
        <div className="join-shot">
          <img className="join-shot-img" src={JOIN.image} alt={JOIN.alt} loading="lazy" />
        </div>
        <div className="join-card">
          <h2 className="join-headline" aria-label={JOIN.title.join(" ")}>
            {JOIN.title.map((line) => (
              <span key={line} className="line" aria-hidden="true">
                <Letters text={line} />
              </span>
            ))}
          </h2>
          <p className="join-sub body-copy">
            <RisingCopy text={JOIN.sub} />
          </p>
          <div data-cta>
            {GROUP_LINK
              ? <PillButton href={GROUP_LINK} icon={WhatsAppIcon}>{JOIN.cta}</PillButton>
              : <p className="pill pill--outline"><WhatsAppIcon className="pill-icon" />{JOIN.soon}</p>}
          </div>
        </div>
        <Peel className="join-tape" src={LIME_TAPE} width="20vw" height="5.178vw" back="lime" peelIn={1.08} />
      </div>
    </section>
  );
}
