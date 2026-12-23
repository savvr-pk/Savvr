"use client";

import { useEffect, useRef, useState } from "react";
import { HandNote } from "@/components/ui/HandNote";
import { Letters } from "@/components/ui/Letters";
import { Peel } from "@/components/ui/Peel";
import { Tag } from "@/components/ui/Tag";
import { LIME_TAPE } from "@/content/site";
import { chipFlip } from "@/lib/effects";
import { MOTION, gsap, shuffle } from "@/lib/motion";

const play = "rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const Note = ({ children }: { children: React.ReactNode }) => <p className="text-sm text-brand/80">{children}</p>;

function Demo({ title, note, onPlay, children }: { title: string; note: string; onPlay?: () => void; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 border-t border-dotted border-brand/50 pt-4">
      <div className="flex min-h-10 items-center justify-between gap-4">
        <h3 className="font-heading text-2xl font-extrabold uppercase leading-none tracking-tight">{title}</h3>
        {onPlay && <button type="button" onClick={onPlay} className={play}>Play</button>}
      </div>
      <div className="flex min-h-28 items-center overflow-hidden">{children}</div>
      <Note>{note}</Note>
    </div>
  );
}

export function MotionDemos() {
  const letters = useRef<HTMLParagraphElement>(null);
  const chip = useRef<HTMLDivElement>(null);
  const [moved, setMoved] = useState(false);
  const { reveal, chip: flip } = MOTION;

  useEffect(() => () => gsap.killTweensOf([letters.current, chip.current]), []);

  return (
    <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
      <Demo
        title="Letters rise"
        note={`Every headline. ${reveal.duration}s a letter, ${reveal.stagger}s apart, in random order, ${reveal.ease}.`}
        onPlay={() => {
          const chars = shuffle(letters.current!.querySelectorAll(".char"));
          gsap.fromTo(chars, { yPercent: reveal.hidden }, { yPercent: 0, duration: reveal.duration, stagger: reveal.stagger, ease: reveal.ease, overwrite: true });
        }}
      >
        <p ref={letters} aria-label="Big words" className="font-heading text-7xl font-extrabold uppercase leading-none tracking-tight">
          <Letters text="BIG WORDS" />
        </p>
      </Demo>
      <Demo
        title="Chip flip"
        note={`Small labels turn in on their side. ${flip.duration}s, ${flip.ease}.`}
        onPlay={() => void chipFlip(chip.current!.firstElementChild as HTMLElement).play()}
      >
        <div ref={chip} className="origin-left scale-150"><Tag>Fresh today</Tag></div>
      </Demo>
      <Demo title="Easing" note="Pop for icons and labels. Settle for panels and toggles. Reveal for pictures opening." onPlay={() => setMoved((m) => !m)}>
        <ul className="w-full space-y-3 text-sm">
          {["pop", "settle", "reveal"].map((name) => (
            <li key={name} className="flex items-center gap-4">
              <code className="w-14">{name}</code>
              <span className="relative h-7 flex-1 rounded-full bg-canvas-deep">
                <span
                  className="absolute top-0 size-7 rounded-full bg-brand"
                  style={{ left: moved ? "calc(88% - 1.75rem)" : "0%", transition: `left .8s var(--ease-${name})` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </Demo>
      <PeelDemo />
    </div>
  );
}

function PeelDemo() {
  const [stuck, setStuck] = useState(0.45);
  return (
    <Demo title="Peel" note="Drag to press the tape down. On the page, scrolling does this. The --peel property runs from 0 to 1.">
      <div className="flex w-full flex-wrap items-center gap-8" style={{ "--peel": stuck } as React.CSSProperties}>
        <Peel mode="manual" src={LIME_TAPE} width="200px" height="52px" back="lime" from={0.55} className="h-[52px] w-[200px]" />
        <input aria-label="How far the tape is stuck down" type="range" min={0} max={1} step={0.01} value={stuck} onChange={(e) => setStuck(Number(e.target.value))} className="min-w-32 flex-1 accent-brand" />
      </div>
    </Demo>
  );
}

export function NoteSpecimen() {
  return (
    <div className="relative h-40 w-64">
      <HandNote lines={["made today,", "still good."]} style={{ "--hand-w": "256px", "--note-fs": "18px", "--note-lh": "20px", "--note-indent-x": "18px", "--note-indent-y": "14px", "--note-bow": "8px", "--note-lead-x": "24px", "--note-lead-y": "20px", "--note-tail": "18px" }} />
    </div>
  );
}
