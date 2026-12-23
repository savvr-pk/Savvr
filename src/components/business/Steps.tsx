import { Peel } from "@/components/ui/Peel";
import { Tag } from "@/components/ui/Tag";
import { STEPS } from "@/content/business";
import { CREAM_TAPE, LIME_TAPE } from "@/content/site";
import { Reveal } from "./Reveal";

const TAPES = [{ src: LIME_TAPE, back: "lime", ratio: 0.2589 }, { src: CREAM_TAPE, back: "cream", ratio: 0.1656 }] as const;

export function Steps() {
  return (
    <Reveal className="steps" id="how-it-works">
      <div className="steps-side">
        <Tag>{STEPS.tag}</Tag>
        <h2 className="steps-title">{STEPS.title}</h2>
        <div className="steps-shots">
          {STEPS.shots.map(({ src, alt }, i) => (
            <figure key={src}>
              <Peel src={TAPES[i].src} back={TAPES[i].back} width="var(--shot-tape)" height={`calc(var(--shot-tape) * ${TAPES[i].ratio})`} />
              <img src={src} alt={alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
      <ol className="steps-list">
        {STEPS.items.map(({ title, text }, i) => (
          <li key={title} data-rise>
            <span className="steps-number" aria-hidden="true">{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
