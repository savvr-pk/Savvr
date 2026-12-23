"use client";

import { useEffect, useRef, useState } from "react";
import { Letters } from "@/components/ui/Letters";
import { ArrowIcon, SoundOffIcon, SoundOnIcon } from "@/components/ui/icons";
import { SiteLink } from "@/components/ui/SiteLink";
import { MARK, NAV } from "@/content/site";
import { MOTION, enter, gsap, isMobile, reducedMotion, shuffle, whenRevealed } from "@/lib/motion";
import { SOUNDS, playOnce, setSound } from "@/lib/sound";

/** Torn-paper tab that pulls a sheet of links down (sideways on mobile). */
export function SiteMenu() {
  const ref = useRef<HTMLElement>(null);
  const tabRef = useRef<HTMLButtonElement>(null);
  const motion = useRef<{ sheet: gsap.core.Timeline; links: gsap.core.Timeline } | null>(null);
  const [open, setOpen] = useState(false);
  const [sound, setSoundState] = useState(false);

  useEffect(() => {
    const root = ref.current!;
    if (reducedMotion()) return;
    const mm = gsap.matchMedia(root);
    const { reveal } = MOTION;
    const build = () => {
      const panel = root.querySelector<HTMLElement>(".menu-panel")!;
      const inner = root.querySelector<HTMLElement>(".menu-sheet")!;
      const pop = { duration: 0.7, ease: "back.out(1.9)" };
      const sheet = gsap.timeline({ paused: true });
      if (isMobile()) enter(sheet, panel, { width: 0 }, { width: () => inner.offsetWidth, ...pop }, 0);
      else {
        enter(sheet, panel, { height: 0 }, { height: "auto", ...pop }, 0);
        enter(sheet, inner, { yPercent: -100 }, { yPercent: 0, ...pop }, 0);
      }
      const links = gsap.timeline({ paused: true });
      root.querySelectorAll<HTMLElement>(".menu-item").forEach((item, i) => {
        const at = 0.28 + 0.16 * i;
        enter(links, item.querySelector(".menu-rule"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power2.out" }, at);
        enter(links, shuffle(item.querySelectorAll(".char")), { yPercent: reveal.hidden }, { yPercent: 0, duration: reveal.duration, stagger: reveal.stagger, ease: reveal.ease }, at + 0.1);
        enter(links, item.querySelector(".menu-arrow"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2.2)" }, at + 0.26);
      });
      motion.current = { sheet, links };
      return () => {
        motion.current = null;
        setOpen(false);
      };
    };
    mm.add("(max-width: 743px)", build);
    mm.add("(min-width: 744px)", build);

    const tab = tabRef.current!;
    // x/y are zeroed because the CSS start position would otherwise be added on top.
    const away = isMobile() ? { x: 0, y: 0, xPercent: 115 } : { x: 0, y: 0, yPercent: -115 };
    tab.classList.add("is-arriving");
    gsap.set(tab, away);
    let arrive: gsap.core.Tween | null = null;
    const off = whenRevealed(() => {
      arrive = gsap.fromTo(tab, away, {
        x: 0, y: 0, xPercent: 0, yPercent: 0, duration: 0.75, delay: 0.7, ease: "back.out(1.9)",
        onComplete: () => tab.classList.remove("is-arriving"),
      });
    });
    return () => {
      off();
      arrive?.kill();
      mm.revert();
      gsap.set(tab, { clearProps: "transform" });
    };
  }, []);

  useEffect(() => {
    const m = motion.current;
    if (!m) return;
    gsap.killTweensOf(m.sheet);
    if (open) {
      m.sheet.play();
      m.links.play();
    } else if (m.sheet.time() > 0) {
      m.links.pause();
      m.sheet.tweenTo(0, { duration: 0.85, ease: "power2.inOut", onComplete: () => void m.links.pause(0) });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      tabRef.current?.focus();
    };
    const outside = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".menu-tab, .menu-sound")) setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("click", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("click", outside);
    };
  }, [open]);

  const Speaker = sound ? SoundOnIcon : SoundOffIcon;
  return (
    <nav ref={ref} className="site-menu" data-open={open} aria-label="Main">
      <div className="menu-panel" id="site-menu-panel" inert={!open}>
        <div className="menu-sheet">
          <ul className="menu-list">
            {NAV.map(({ label, href, thumb }) => (
              <li key={label} className="menu-item">
                <span className="menu-rule" aria-hidden="true" />
                <SiteLink className="menu-link" href={href} aria-label={label} onMouseEnter={() => open && playOnce(SOUNDS.tick)}>
                  <span className="menu-thumb" aria-hidden="true">
                    <img src={thumb} alt="" />
                  </span>
                  <span className="menu-label" aria-hidden="true">
                    <Letters text={label} />
                  </span>
                  <span className="menu-arrow" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button
        ref={tabRef}
        className="menu-tab"
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-menu-panel"
        onClick={() => {
          playOnce(SOUNDS.pull);
          setOpen((o) => !o);
        }}
      >
        <span className="menu-tab-sheet">PULL ME</span>
      </button>
      <button
        className="menu-sound"
        type="button"
        aria-label="Sound"
        aria-pressed={sound}
        onClick={() => {
          setSound(!sound);
          setSoundState(!sound);
          if (!sound) playOnce(SOUNDS.toggle);
        }}
      >
        <Speaker />
        <span className="menu-sound-ball" aria-hidden="true"><img src={MARK} alt="" /></span>
      </button>
    </nav>
  );
}
