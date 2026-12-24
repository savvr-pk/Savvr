"use client";

import { useEffect, useRef, type ComponentType, type SVGProps } from "react";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import { ArchedLine, Letters } from "@/components/ui/Letters";
import { SiteLink } from "@/components/ui/SiteLink";
import { FOOTER, FOOTER_FOOD, NAV, SOCIALS } from "@/content/site";
import { initPoke } from "@/lib/effects";
import { gsap } from "@/lib/motion";
import type { SocialId, Vars } from "@/types/content";
import { initFood, initFooterReveal } from "./footer-motion";

const ICONS: Record<SocialId, ComponentType<SVGProps<SVGSVGElement>>> = {
  instagram: InstagramIcon, whatsapp: WhatsAppIcon, email: MailIcon,
};

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      offs.push(initFooterReveal(root), initFood(root, FOOTER_FOOD), initPoke(root, ".footer-headline"));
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
        <h2 className="footer-headline" aria-label={`${FOOTER.title.join(". ")}.`}>
          {FOOTER.title.map((line) => (
            <ArchedLine key={line} text={line} />
          ))}
        </h2>
        <ul className="footer-socials" data-cta>
          {SOCIALS.map(({ id, label, href }) => {
            const Icon = ICONS[id];
            return (
              <li key={id}>
                {href
                  ? <SiteLink className="social-disc" href={href} aria-label={label}><Icon /></SiteLink>
                  : <span className="social-disc" role="img" aria-label={`${label}, coming soon`}><Icon /></span>}
              </li>
            );
          })}
        </ul>
        <div className="footer-food" aria-hidden="true">
          {FOOTER_FOOD.map((f) => (
            <img key={f.src} src={f.src} alt="" draggable={false} loading="lazy"
              style={{ "--w": f.w, "--x": f.x, "--y": f.y, "--ratio": f.ratio, "--turn": `${f.turn}deg` } as Vars} />
          ))}
        </div>
        <p className="footer-legal">{FOOTER.legal}</p>
      </div>
    </footer>
  );
}
