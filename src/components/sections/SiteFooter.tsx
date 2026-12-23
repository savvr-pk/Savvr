"use client";

import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ArchedLine, Letters } from "@/components/ui/Letters";
import { SiteLink } from "@/components/ui/SiteLink";
import { FOOTER, HELLO_LINK, LOGO, NAV, WHATSAPP } from "@/content/site";
import { initPoke } from "@/lib/effects";
import { gsap } from "@/lib/motion";
import type { Vars } from "@/types/content";
import { initBalls, initFooterReveal } from "./footer-motion";

const ball = (b: { d: number; x: number; y: number }): Vars => ({ "--ball-d": b.d, "--ball-x": b.x, "--ball-y": b.y });

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(initFooterReveal(root), initBalls(root), initPoke(root, ".footer-headline"));
    }, root);
    return () => {
      offs.forEach((off) => off());
      ctx.revert();
    };
  }, []);

  return (
    <footer ref={ref} className="site-footer" id="footer">
      <nav className="footer-nav" aria-label="Footer">
        <ul>
          {NAV.map(({ label, href }) => (
            <li key={label}>
              <SiteLink className="footer-link" href={href} aria-label={label}>
                <span className="footer-link-label" aria-hidden="true">
                  <Letters text={label} />
                </span>
                <span className="footer-link-dot" aria-hidden="true" />
              </SiteLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="footer-bottom">
        <img className="footer-mark" src={LOGO} alt="" draggable={false} />
        <h2 className="footer-headline" aria-label={FOOTER.title.join(" ")}>
          {FOOTER.title.map((line) => (
            <ArchedLine key={line} text={line} />
          ))}
        </h2>
        <div className="footer-balls">
          {FOOTER.badges.map((b) => (
            <div key={b.src} className="footer-ball" style={ball(b)} aria-hidden="true">
              <img className="footer-ball-art" src={b.src} alt="" draggable={false} />
            </div>
          ))}
          <a className="footer-ball footer-ball--disc" style={ball(FOOTER.whatsapp)} href={HELLO_LINK} target="_blank" rel="noreferrer" aria-label={`WhatsApp, ${WHATSAPP.display}`}>
            <WhatsAppIcon className="footer-ball-mark" />
          </a>
        </div>
        <p className="footer-legal">
          {FOOTER.legal}
          <span aria-hidden="true"> · </span>
          <a href={HELLO_LINK} target="_blank" rel="noreferrer">WhatsApp {WHATSAPP.display}</a>
        </p>
      </div>
    </footer>
  );
}
